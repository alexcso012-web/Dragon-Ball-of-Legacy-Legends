/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useRef, useState } from 'react';
import { DialogueBox } from './components/DialogueBox';
import { EndingModal } from './components/EndingModal';
import { GameOverModal } from './components/GameOverModal';
import { HUD } from './components/HUD';
import { FastTravelModal, MenuModal, ShopModal } from './components/MenuModal';
import { TitleScreen } from './components/TitleScreen';
import { TouchControls } from './components/TouchControls';
import { GameEngine } from './game/engine';
import { getMostRecentSave } from './game/save';
import type { HudSnapshot, SaveData } from './game/types';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [loadModalOpen, setLoadModalOpen] = useState(false);
  const [recentSave, setRecentSave] = useState<SaveData | null>(() => getMostRecentSave());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new GameEngine(canvas, (snap) => {
      setHud(snap);
    });
    engineRef.current = engine;
    engine.startLoop();

    // Support ?autostart=1 for instant playable verification
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      engine.startNewGame();
    }

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const refreshRecent = () => {
    setRecentSave(getMostRecentSave());
  };

  const engine = engineRef.current;
  const settings = engine?.getSettings();
  const saveSnapshot = engine?.getSaveSnapshot();

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0c1220]">
      {/* Isolated live Canvas2D world surface */}
      <canvas
        ref={canvasRef}
        data-testid="game-canvas"
        className="block h-full w-full pixelated"
      />

      {/* Title Screen */}
      {hud?.screen === 'title' && (
        <TitleScreen
          recentSave={recentSave}
          onNewGame={() => {
            setLoadModalOpen(false);
            engine?.startNewGame();
          }}
          onContinue={() => {
            const latest = getMostRecentSave();
            if (latest) {
              setLoadModalOpen(false);
              engine?.loadGame(latest);
            } else {
              engine?.startNewGame();
            }
          }}
          onOpenLoad={() => {
            refreshRecent();
            setLoadModalOpen(true);
          }}
        />
      )}

      {/* Playing HUD */}
      {hud && hud.screen === 'playing' && (
        <>
          <HUD
            hud={hud}
            onPause={() => engine?.setPaused(true)}
            onToggleMute={() => engine?.toggleMute()}
            onQuickSave={() => {
              engine?.saveGame('slot1', true);
              refreshRecent();
            }}
            onInteract={() => engine?.triggerTouchAction('interact')}
            onBeamClashPress={() => engine?.pressBeamClashInput()}
          />

          {/* Mobile Touch Controls (hidden during dialogue/cutscene/shop/travel) */}
          {settings && !hud.dialogue && !hud.letterbox && !hud.shopOpen && !hud.travelOpen && (
            <TouchControls
              settings={settings}
              ikariUnlocked={hud.ikariUnlocked}
              canTransform={hud.canTransform}
              transformed={hud.transformed}
              equippedTransform={hud.equippedTransform}
              activeTransform={hud.activeTransform}
              interactPrompt={hud.interactPrompt}
              onMove={(dx, dy) => engine?.setTouchVector(dx, dy)}
              onAction={(a) => engine?.triggerTouchAction(a)}
            />
          )}

          {/* Dialogue / Cutscene Box */}
          {hud.dialogue && (
            <DialogueBox
              dialogue={hud.dialogue}
              onAdvance={() => engine?.advanceDialogue()}
              onSelectChoice={(c) => engine?.selectDialogueChoice(c)}
            />
          )}

          {/* Shop Modal */}
          {hud.shopOpen && engine && (
            <ShopModal
              stock={engine.getShopStock()}
              zeni={hud.zeni}
              onBuy={(id) => engine.buyItem(id)}
              onClose={() => engine.closeShop()}
            />
          )}

          {/* Fast Travel Modal */}
          {hud.travelOpen && saveSnapshot && (
            <FastTravelModal
              discoveredMaps={saveSnapshot.discoveredMaps}
              currentMapId={hud.mapId}
              onTravel={(id) => engine?.fastTravelTo(id)}
              onClose={() => engine?.closeTravel()}
            />
          )}
        </>
      )}

      {/* Pause / Full RPG Menu */}
      {hud?.screen === 'paused' && saveSnapshot && settings && (
        <MenuModal
          save={saveSnapshot}
          settings={settings}
          mode="pause"
          onResume={() => engine?.setPaused(false)}
          onAllocate={(attr) => engine?.allocateSkillPoint(attr)}
          onUpgradeSkillNode={(nodeId) => engine?.upgradeSkillNode(nodeId)}
          onUseItem={(id) => engine?.useItem(id)}
          onEquipItem={(id) => engine?.equipItem(id)}
          onEquipSpecial={(id) => engine?.equipSpecial(id)}
          onEquipTransform={(id) => engine?.equipTransform(id)}
          onTrackQuest={(id) => engine?.trackQuest(id)}
          onSaveSlot={(slot) => {
            engine?.saveGame(slot, true);
            refreshRecent();
          }}
          onLoadSlot={(data) => engine?.loadGame(data)}
          onUpdateSettings={(partial) => engine?.updateSettings(partial)}
          onReturnTitle={() => {
            refreshRecent();
            engine?.returnToTitle();
          }}
        />
      )}

      {/* Load Save modal from Title Screen */}
      {hud?.screen === 'title' && loadModalOpen && saveSnapshot && settings && (
        <MenuModal
          save={saveSnapshot}
          settings={settings}
          mode="load_only"
          onResume={() => setLoadModalOpen(false)}
          onAllocate={() => {}}
          onUpgradeSkillNode={() => {}}
          onUseItem={() => {}}
          onEquipItem={() => {}}
          onEquipSpecial={() => {}}
          onEquipTransform={() => {}}
          onTrackQuest={() => {}}
          onSaveSlot={() => {}}
          onLoadSlot={(data) => {
            setLoadModalOpen(false);
            engine?.loadGame(data);
          }}
          onUpdateSettings={(partial) => engine?.updateSettings(partial)}
          onReturnTitle={() => setLoadModalOpen(false)}
        />
      )}

      {/* Game Over Modal */}
      {hud?.screen === 'gameover' && (
        <GameOverModal
          level={hud.level}
          powerLevel={hud.powerLevel}
          enemiesDefeated={hud.enemiesDefeated}
          onRetry={() => engine?.retryFromCheckpoint()}
          onLoadSave={() => {
            refreshRecent();
            setLoadModalOpen(true);
            engine?.returnToTitle();
          }}
          onTitle={() => {
            refreshRecent();
            engine?.returnToTitle();
          }}
        />
      )}

      {/* Rebirth Ending Modal */}
      {hud?.screen === 'ending' && (
        <EndingModal
          hud={hud}
          onFreeRoam={() => engine?.continuePostGame()}
          onContinueArc4={hud.canContinueToArc4 ? () => engine?.continueToArc4() : undefined}
          onTitle={() => {
            refreshRecent();
            engine?.returnToTitle();
          }}
        />
      )}
    </div>
  );
}
