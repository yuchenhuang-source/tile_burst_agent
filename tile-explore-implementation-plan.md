# Tile Explore 实现计划

---

## 项目信息

- **项目路径**: `/Users/yuchenhuang/Downloads/sudoku/tile_explore`
- **模板路径**: `/Users/yuchenhuang/Downloads/sudoku/playable-ad-template`

---

## 工作流程约定

### 阶段性提交流程

每个实现阶段结束后，AI 会：

1. **总结本阶段完成的内容**
2. **列出新增/修改的文件**
3. **说明测试结果**
4. **停下来等待你提交 commit**

```
┌─────────────────────────────────────────────────────────────────┐
│                    ✅ 阶段 X 完成                               │
├─────────────────────────────────────────────────────────────────┤
│ 【完成内容】                                                    │
│   - 功能1                                                       │
│   - 功能2                                                       │
│                                                                 │
│ 【新增文件】                                                    │
│   - src/game/xxx.ts                                             │
│   - src/game/yyy.ts                                             │
│                                                                 │
│ 【修改文件】                                                    │
│   - src/game/zzz.ts                                             │
│                                                                 │
│ 【测试结果】                                                    │
│   - 单元测试: 10/10 通过                                        │
│   - 编译检查: 通过                                              │
│                                                                 │
│ 【建议 commit 信息】                                            │
│   feat: 实现 xxx 功能                                           │
│                                                                 │
│ ⏸️ 请提交 commit 后告诉我，我继续下一阶段                       │
└─────────────────────────────────────────────────────────────────┘
```

### 阶段划分

| 阶段 | 内容 | 预计文件数 |
|------|------|-----------|
| **阶段0** | 项目初始化（从模板复制、配置） | ~15 |
| **阶段1** | 配置文件（game-config, layout-config, animation-config） | 3 |
| **阶段2** | 类型定义（GameTypes 扩展） | 1 |
| **阶段3** | 核心逻辑（TileGameLogic, CollectionSlotManager, TileMatchValidator） | 3 |
| **阶段4** | 基础组件（Tile, CollectionSlot） | 2 |
| **阶段5** | UI组件（StarBar, PropButton, ShopButton, GuideHand） | 4 |
| **阶段6** | 控制器（TileInteractionController, PropController） | 2 |
| **阶段7** | 场景整合（Game.ts, Preloader.ts） | 2 |
| **阶段8** | 动画系统（AnimationManager 扩展） | 1 |
| **阶段9** | 调试工具（Logger, StateSnapshot, DebugPanel） | 3 |
| **阶段10** | 最终测试与优化 | - |

---

## 模板依赖分析

### 可直接复用的模板文件（✅ 无需修改或少量修改）

| 文件 | 路径 | 复用程度 | 说明 |
|------|------|----------|------|
| **EventBus** | `game/EventBus.ts` | ✅ 直接复用 | 只需扩展 EVENT_NAMES 添加 Tile 相关事件 |
| **LayoutManager** | `game/managers/LayoutManager.ts` | ✅ 直接复用 | 横竖屏检测、画布尺寸管理 |
| **AudioSystem** | `game/audio/AudioSystem.ts` | ✅ 直接复用 | 只需扩展 SoundTrigger 枚举 |
| **InputSystem** | `game/systems/InputSystem.ts` | ✅ 直接复用 | 指针和键盘输入处理 |
| **AnimationManager** | `game/animations/AnimationManager.ts` | ⚠️ 需扩展 | 保留基础动画，添加 Tile 专用动画 |
| **main.ts** | `game/main.ts` | ✅ 直接复用 | 游戏启动入口 |
| **Boot.ts** | `game/scenes/Boot.ts` | ✅ 直接复用 | 启动场景 |
| **download.ts** | `utils/download.ts` | ✅ 直接复用 | 商城跳转功能 |
| **GameTypes.ts** | `game/types/GameTypes.ts` | ⚠️ 需扩展 | 保留基础类型，添加 Tile 相关类型 |

### 需要修改的模板文件（⚠️ 基于模板修改）

| 文件 | 路径 | 修改内容 |
|------|------|----------|
| **Preloader.ts** | `game/scenes/Preloader.ts` | 替换资源加载列表（Tile图片、UI图片、音效） |
| **Game.ts** | `game/scenes/Game.ts` | 重写整个场景逻辑（核心游戏场景） |
| **GameFlowController.ts** | `game/controllers/GameFlowController.ts` | 修改流程状态和通关/失败逻辑 |

### 需要新建的文件（🆕 全新开发）

| 文件 | 路径 | 说明 |
|------|------|------|
| **Tile.ts** | `game/components/Tile.ts` | 单个 Tile 组件 |
| **TileStack.ts** | `game/components/TileStack.ts` | Tile 堆叠区组件 |
| **CollectionSlot.ts** | `game/components/CollectionSlot.ts` | 收集槽组件 |
| **StarBar.ts** | `game/components/StarBar.ts` | 顶部星星条组件 |
| **PropButton.ts** | `game/components/PropButton.ts` | 道具按钮组件 |
| **ShopButton.ts** | `game/components/ShopButton.ts` | 商城按钮组件 |
| **GuideHand.ts** | `game/components/GuideHand.ts` | 引导手指组件 |
| **TileGameLogic.ts** | `game/logic/TileGameLogic.ts` | 核心游戏逻辑 |
| **CollectionSlotManager.ts** | `game/logic/CollectionSlotManager.ts` | 收集槽管理 |
| **TileMatchValidator.ts** | `game/logic/TileMatchValidator.ts` | 匹配验证器 |
| **GameState.ts** | `game/logic/GameState.ts` | 游戏状态管理 |
| **TileInteractionController.ts** | `game/controllers/TileInteractionController.ts` | Tile 交互控制器 |
| **PropController.ts** | `game/controllers/PropController.ts` | 道具控制器 |
| **game-config.ts** | `game/config/game-config.ts` | 统一配置文件 |
| **layout-config.ts** | `game/config/layout-config.ts` | 布局配置 |
| **animation-config.ts** | `game/config/animation-config.ts` | 动画配置 |

### 文件依赖关系图

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        模板提供（直接复用）                              │
├─────────────────────────────────────────────────────────────────────────┤
│  EventBus.ts ──────────────────────────────────────────────────────────│
│       ↑                                                                 │
│  LayoutManager.ts ─────────────────────────────────────────────────────│
│       ↑                                                                 │
│  AudioSystem.ts ───────────────────────────────────────────────────────│
│       ↑                                                                 │
│  InputSystem.ts ───────────────────────────────────────────────────────│
│       ↑                                                                 │
│  AnimationManager.ts ──────────────────────────────────────────────────│
│       ↑                                                                 │
│  main.ts / Boot.ts / download.ts ──────────────────────────────────────│
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼ 依赖
┌─────────────────────────────────────────────────────────────────────────┐
│                        需要修改（基于模板）                              │
├─────────────────────────────────────────────────────────────────────────┤
│  Preloader.ts ─────── 修改资源加载列表                                  │
│       ↓                                                                 │
│  Game.ts ─────────── 重写场景逻辑，调用新组件                           │
│       ↓                                                                 │
│  GameFlowController.ts ─── 修改流程状态                                 │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼ 调用
┌─────────────────────────────────────────────────────────────────────────┐
│                        全新开发（游戏特定）                              │
├─────────────────────────────────────────────────────────────────────────┤
│  组件层:                                                                │
│    Tile.ts / TileStack.ts / CollectionSlot.ts / StarBar.ts             │
│    PropButton.ts / ShopButton.ts / GuideHand.ts                        │
│       ↓                                                                 │
│  逻辑层:                                                                │
│    TileGameLogic.ts / CollectionSlotManager.ts / TileMatchValidator.ts │
│    GameState.ts                                                         │
│       ↓                                                                 │
│  控制器层:                                                              │
│    TileInteractionController.ts / PropController.ts                    │
│       ↓                                                                 │
│  配置层:                                                                │
│    game-config.ts / layout-config.ts / animation-config.ts             │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 测试策略

### 测试框架选择

当前模板项目没有配置测试框架，建议添加 **Vitest**（与 Vite 完美集成）：

```bash
# 安装测试依赖
npm install -D vitest @vitest/ui jsdom
```

### 分层测试策略

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           测试金字塔                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                          ┌─────────┐                                    │
│                          │  E2E    │  ← 手动测试（浏览器运行）           │
│                          │  测试   │                                    │
│                        ┌─┴─────────┴─┐                                  │
│                        │   集成测试   │  ← 组件交互测试                  │
│                      ┌─┴─────────────┴─┐                                │
│                      │     单元测试     │  ← 纯逻辑测试（最多）          │
│                      └─────────────────┘                                │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 开发阶段测试计划

#### 阶段1：逻辑层单元测试（最重要，先写）

这些是**纯 TypeScript 逻辑**，不依赖 Phaser，可以完全单元测试：

| 文件 | 测试文件 | 测试内容 |
|------|----------|----------|
| `TileMatchValidator.ts` | `TileMatchValidator.test.ts` | 3个相同检测、边界情况 |
| `CollectionSlotManager.ts` | `CollectionSlotManager.test.ts` | 插入位置计算、槽满检测、撤回逻辑 |
| `TileGameLogic.ts` | `TileGameLogic.test.ts` | 遮挡计算、亮度更新、洗牌算法 |
| `GameState.ts` | `GameState.test.ts` | 状态更新、星星计数、道具次数 |

**示例：CollectionSlotManager 单元测试**

```typescript
// src/game/logic/__tests__/CollectionSlotManager.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { CollectionSlotManager } from '../CollectionSlotManager';

describe('CollectionSlotManager', () => {
  let manager: CollectionSlotManager;

  beforeEach(() => {
    manager = new CollectionSlotManager();
  });

  describe('insertTile', () => {
    it('空槽时插入到第一个位置', () => {
      const index = manager.insertTile({ id: 1, type: 'A' });
      expect(index).toBe(0);
      expect(manager.getSlots()).toHaveLength(1);
    });

    it('相同类型插入到相同类型旁边', () => {
      manager.insertTile({ id: 1, type: 'A' });
      manager.insertTile({ id: 2, type: 'B' });
      const index = manager.insertTile({ id: 3, type: 'A' });
      
      expect(index).toBe(1); // A 后面
      expect(manager.getSlots().map(t => t.type)).toEqual(['A', 'A', 'B']);
    });

    it('不同类型插入到末尾', () => {
      manager.insertTile({ id: 1, type: 'A' });
      manager.insertTile({ id: 2, type: 'B' });
      const index = manager.insertTile({ id: 3, type: 'C' });
      
      expect(index).toBe(2);
    });
  });

  describe('checkMatch', () => {
    it('没有3个相同时返回null', () => {
      manager.insertTile({ id: 1, type: 'A' });
      manager.insertTile({ id: 2, type: 'A' });
      manager.insertTile({ id: 3, type: 'B' });
      
      expect(manager.checkMatch()).toBeNull();
    });

    it('有3个相同时返回匹配的tiles', () => {
      manager.insertTile({ id: 1, type: 'A' });
      manager.insertTile({ id: 2, type: 'A' });
      manager.insertTile({ id: 3, type: 'A' });
      
      const matched = manager.checkMatch();
      expect(matched).toHaveLength(3);
      expect(matched?.every(t => t.type === 'A')).toBe(true);
    });
  });

  describe('isFull', () => {
    it('6个不同类型时返回true', () => {
      ['A', 'B', 'C', 'D', 'E', 'F'].forEach((type, i) => {
        manager.insertTile({ id: i, type });
      });
      
      expect(manager.isFull()).toBe(true);
    });
  });

  describe('undoLast', () => {
    it('撤回最后插入的tile', () => {
      manager.insertTile({ id: 1, type: 'A' });
      manager.insertTile({ id: 2, type: 'B' });
      
      const undone = manager.undoLast();
      
      expect(undone?.id).toBe(2);
      expect(manager.getSlots()).toHaveLength(1);
    });

    it('空槽时返回null', () => {
      expect(manager.undoLast()).toBeNull();
    });
  });
});
```

**示例：TileGameLogic 单元测试**

```typescript
// src/game/logic/__tests__/TileGameLogic.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { TileGameLogic } from '../TileGameLogic';

describe('TileGameLogic', () => {
  let logic: TileGameLogic;

  beforeEach(() => {
    // 3层金字塔：底层3个，中层2个，顶层1个
    logic = new TileGameLogic({
      layers: 3,
      tilesPerLayer: [3, 2, 1],
    });
  });

  describe('isTileClickable', () => {
    it('顶层tile可点击', () => {
      const topTile = logic.getTilesAtLayer(3)[0];
      expect(logic.isTileClickable(topTile)).toBe(true);
    });

    it('被遮挡的tile不可点击', () => {
      const bottomTile = logic.getTilesAtLayer(1)[0];
      expect(logic.isTileClickable(bottomTile)).toBe(false);
    });

    it('上层消除后下层变为可点击', () => {
      const topTile = logic.getTilesAtLayer(3)[0];
      logic.removeTile(topTile);
      
      // 检查正下方的tile是否变为可点击
      const middleTile = logic.getTileBelow(topTile);
      expect(logic.isTileClickable(middleTile)).toBe(true);
    });
  });

  describe('getBrightness', () => {
    it('顶层亮度为1.0', () => {
      const topTile = logic.getTilesAtLayer(3)[0];
      expect(logic.getBrightness(topTile)).toBe(1.0);
    });

    it('中层亮度为0.75', () => {
      const middleTile = logic.getTilesAtLayer(2)[0];
      expect(logic.getBrightness(middleTile)).toBe(0.75);
    });

    it('底层亮度为0.5', () => {
      const bottomTile = logic.getTilesAtLayer(1)[0];
      expect(logic.getBrightness(bottomTile)).toBe(0.5);
    });
  });

  describe('shuffle', () => {
    it('洗牌后tile数量不变', () => {
      const beforeCount = logic.getAllTiles().length;
      logic.shuffle();
      const afterCount = logic.getAllTiles().length;
      
      expect(afterCount).toBe(beforeCount);
    });

    it('洗牌后位置发生变化', () => {
      const beforePositions = logic.getAllTiles().map(t => ({ x: t.x, y: t.y }));
      logic.shuffle();
      const afterPositions = logic.getAllTiles().map(t => ({ x: t.x, y: t.y }));
      
      // 至少有一个位置不同
      const hasChange = beforePositions.some((pos, i) => 
        pos.x !== afterPositions[i].x || pos.y !== afterPositions[i].y
      );
      expect(hasChange).toBe(true);
    });
  });
});
```

#### 阶段2：配置验证测试

```typescript
// src/game/config/__tests__/game-config.test.ts
import { describe, it, expect } from 'vitest';
import { gameConfig } from '../game-config';

describe('GameConfig Validation', () => {
  it('每种tile数量是3的倍数', () => {
    const typeCounts = new Map<string, number>();
    
    gameConfig.levelData.tiles.forEach(tile => {
      const count = typeCounts.get(tile.type) || 0;
      typeCounts.set(tile.type, count + 1);
    });
    
    typeCounts.forEach((count, type) => {
      expect(count % 3).toBe(0, `类型 ${type} 数量 ${count} 不是3的倍数`);
    });
  });

  it('收集槽最大数量为6', () => {
    expect(gameConfig.slot.maxSlots).toBe(6);
  });

  it('动画时长都是正数', () => {
    Object.entries(gameConfig.animations).forEach(([key, value]) => {
      expect(value).toBeGreaterThan(0, `动画 ${key} 时长必须为正数`);
    });
  });

  it('亮度值在0-1范围内', () => {
    gameConfig.stack.brightness.forEach((brightness, layer) => {
      expect(brightness).toBeGreaterThanOrEqual(0);
      expect(brightness).toBeLessThanOrEqual(1);
    });
  });
});
```

#### 阶段3：组件隔离测试（Mock Phaser）

对于依赖 Phaser 的组件，使用 Mock：

```typescript
// src/game/components/__tests__/Tile.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Phaser
vi.mock('phaser', () => ({
  GameObjects: {
    Container: class MockContainer {
      x = 0;
      y = 0;
      setInteractive = vi.fn().mockReturnThis();
      on = vi.fn().mockReturnThis();
      add = vi.fn();
    },
    Image: class MockImage {
      setTint = vi.fn();
    }
  },
  Scene: class MockScene {
    add = {
      image: vi.fn(() => new (vi.mocked(Phaser.GameObjects.Image))())
    };
  }
}));

import { Tile } from '../Tile';

describe('Tile', () => {
  let mockScene: any;

  beforeEach(() => {
    mockScene = {
      add: {
        image: vi.fn(() => ({
          setTint: vi.fn()
        }))
      }
    };
  });

  it('创建时设置正确的位置', () => {
    const tile = new Tile(mockScene, { id: 1, type: 'A', x: 100, y: 200 });
    
    expect(tile.x).toBe(100);
    expect(tile.y).toBe(200);
  });

  it('setClickable 更新可点击状态', () => {
    const tile = new Tile(mockScene, { id: 1, type: 'A', x: 0, y: 0 });
    
    tile.setClickable(true);
    expect(tile.isClickable()).toBe(true);
    
    tile.setClickable(false);
    expect(tile.isClickable()).toBe(false);
  });
});
```

### 开发流程中的测试检查点

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        开发 + 测试流程                                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  1. 写逻辑层代码                                                        │
│     ├── CollectionSlotManager.ts                                        │
│     ├── TileMatchValidator.ts                                           │
│     └── TileGameLogic.ts                                                │
│              │                                                          │
│              ▼                                                          │
│  2. 写单元测试 ← 【检查点1】运行 npm run test                           │
│     ├── CollectionSlotManager.test.ts                                   │
│     ├── TileMatchValidator.test.ts                                      │
│     └── TileGameLogic.test.ts                                           │
│              │                                                          │
│              ▼ 测试通过                                                 │
│  3. 写配置文件                                                          │
│     └── game-config.ts                                                  │
│              │                                                          │
│              ▼                                                          │
│  4. 写配置验证测试 ← 【检查点2】运行 npm run test                       │
│     └── game-config.test.ts                                             │
│              │                                                          │
│              ▼ 测试通过                                                 │
│  5. 写组件代码                                                          │
│     ├── Tile.ts                                                         │
│     ├── TileStack.ts                                                    │
│     └── CollectionSlot.ts                                               │
│              │                                                          │
│              ▼                                                          │
│  6. 浏览器手动测试 ← 【检查点3】npm run dev 查看效果                    │
│              │                                                          │
│              ▼ 视觉效果正确                                             │
│  7. 写控制器代码                                                        │
│     ├── TileInteractionController.ts                                    │
│     └── PropController.ts                                               │
│              │                                                          │
│              ▼                                                          │
│  8. 集成测试 ← 【检查点4】完整流程测试                                  │
│              │                                                          │
│              ▼ 全部通过                                                 │
│  9. 构建测试 ← 【检查点5】npm run build                                 │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 测试命令配置

在 `package.json` 中添加：

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest run --coverage"
  }
}
```

在项目根目录创建 `vitest.config.ts`：

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/game/logic/**/*.ts'],
    },
  },
});
```

### 功能 → 脚本依赖树

下图展示了每个功能所依赖的脚本，以及脚本之间的依赖关系。**从下往上实现，从下往上测试**。

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                    功能 → 脚本依赖树                                     │
│                              （从下往上实现，从下往上测试）                               │
└─────────────────────────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════════════════
第0层：基础配置（最先实现，无依赖）
═══════════════════════════════════════════════════════════════════════════════════════════

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  game-config.ts │  │ layout-config.ts│  │animation-config │  │  GameTypes.ts   │
│  ─────────────  │  │  ─────────────  │  │  ─────────────  │  │  ─────────────  │
│ • Tile种类数量  │  │ • 横竖屏UI位置  │  │ • 动画时长      │  │ • TileData      │
│ • 关卡数据      │  │ • 堆叠区位置    │  │ • 缓动函数      │  │ • SlotData      │
│ • 道具次数      │  │ • 收集槽位置    │  │ • 帧动画配置    │  │ • GameState     │
│ • 亮度配置      │  │ • 道具按钮位置  │  │                 │  │                 │
└────────┬────────┘  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘
         │                    │                    │                    │
         └────────────────────┴────────────────────┴────────────────────┘
                                        │
                              测试: C-01 ~ C-06
                              
═══════════════════════════════════════════════════════════════════════════════════════════
第1层：纯逻辑层（核心算法，不依赖Phaser）
═══════════════════════════════════════════════════════════════════════════════════════════

                    ┌─────────────────────────────────────────┐
                    │           TileMatchValidator.ts          │
                    │           ───────────────────           │
                    │  功能: 检测3个相同                       │
                    │  依赖: GameTypes.ts                      │
                    │  测试: U-17, U-18                        │
                    └────────────────────┬────────────────────┘
                                         │
         ┌───────────────────────────────┼───────────────────────────────┐
         │                               │                               │
         ▼                               ▼                               ▼
┌─────────────────────┐    ┌─────────────────────┐    ┌─────────────────────┐
│CollectionSlotManager│    │   TileGameLogic.ts  │    │    GameState.ts     │
│  ─────────────────  │    │  ─────────────────  │    │  ─────────────────  │
│ 功能:               │    │ 功能:               │    │ 功能:               │
│ • 插入位置计算      │    │ • 遮挡关系计算      │    │ • 星星计数          │
│ • 槽满检测          │    │ • 亮度计算          │    │ • 道具次数          │
│ • 3消检测           │    │ • 洗牌算法          │    │ • 通关/失败判断     │
│ • 撤回逻辑          │    │ • 可点击判断        │    │                     │
│                     │    │                     │    │                     │
│ 依赖:               │    │ 依赖:               │    │ 依赖:               │
│ • TileMatchValidator│    │ • game-config.ts    │    │ • game-config.ts    │
│ • GameTypes.ts      │    │ • GameTypes.ts      │    │ • GameTypes.ts      │
│                     │    │                     │    │                     │
│ 测试: U-01 ~ U-08   │    │ 测试: U-09 ~ U-16   │    │ 测试: U-19 ~ U-21   │
└──────────┬──────────┘    └──────────┬──────────┘    └──────────┬──────────┘
           │                          │                          │
           └──────────────────────────┼──────────────────────────┘
                                      │
                                      ▼
═══════════════════════════════════════════════════════════════════════════════════════════
第2层：组件层（依赖Phaser，可Mock测试）
═══════════════════════════════════════════════════════════════════════════════════════════

┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│   Tile.ts     │ │ TileStack.ts  │ │CollectionSlot │ │  StarBar.ts   │ │ PropButton.ts │
│ ───────────── │ │ ───────────── │ │ ───────────── │ │ ───────────── │ │ ───────────── │
│功能:          │ │功能:          │ │功能:          │ │功能:          │ │功能:          │
│• 显示Tile图片 │ │• 金字塔布局   │ │• 显示6个槽位  │ │• 顶部星星条   │ │• 道具按钮     │
│• 点击反馈动画 │ │• 管理所有Tile │ │• Tile飞入动画 │ │• 星星飞入动画 │ │• 次数显示     │
│• 亮度控制     │ │• 开场动画     │ │• 消除动画     │ │• 数字动画     │ │• 点击事件     │
│• 飞行动画     │ │• 洗牌动画     │ │• 移动动画     │ │               │ │               │
│               │ │               │ │               │ │               │ │               │
│依赖:          │ │依赖:          │ │依赖:          │ │依赖:          │ │依赖:          │
│• GameTypes    │ │• Tile.ts      │ │• Tile.ts      │ │• game-config  │ │• game-config  │
│• anim-config  │ │• TileGameLogic│ │• SlotManager  │ │• GameState    │ │• GameState    │
│• EventBus     │ │• game-config  │ │• anim-config  │ │• anim-config  │ │• EventBus     │
│               │ │• EventBus     │ │• EventBus     │ │• EventBus     │ │               │
│               │ │               │ │               │ │               │ │               │
│测试: P-01~P-03│ │测试: P-04     │ │测试: P-05     │ │测试: (手动)   │ │测试: (手动)   │
└───────┬───────┘ └───────┬───────┘ └───────┬───────┘ └───────┬───────┘ └───────┬───────┘
        │                 │                 │                 │                 │
        └─────────────────┴─────────────────┴─────────────────┴─────────────────┘
                                            │
                                            ▼
┌───────────────┐ ┌───────────────┐ ┌───────────────────────────────────────────────────┐
│ ShopButton.ts │ │ GuideHand.ts  │ │                    模板复用                        │
│ ───────────── │ │ ───────────── │ │ ───────────────────────────────────────────────── │
│功能:          │ │功能:          │ │ • EventBus.ts (直接复用)                          │
│• 商城跳转按钮 │ │• 引导手指     │ │ • LayoutManager.ts (直接复用)                     │
│• 呼吸动画     │ │• 指向动画     │ │ • AudioSystem.ts (扩展SoundTrigger)               │
│• 点击音效     │ │• 点击后消失   │ │ • AnimationManager.ts (扩展动画类型)              │
│               │ │               │ │ • InputSystem.ts (直接复用)                       │
│依赖:          │ │依赖:          │ │                                                   │
│• download.ts  │ │• anim-config  │ │                                                   │
│• anim-config  │ │• EventBus     │ │                                                   │
│• AudioSystem  │ │               │ │                                                   │
└───────┬───────┘ └───────┬───────┘ └───────────────────────────────────────────────────┘
        │                 │
        └─────────────────┘
                │
                ▼
═══════════════════════════════════════════════════════════════════════════════════════════
第3层：控制器层（协调组件交互）
═══════════════════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────┐    ┌─────────────────────────────────────┐
│     TileInteractionController.ts    │    │        PropController.ts            │
│     ─────────────────────────────   │    │     ─────────────────────────────   │
│ 功能:                               │    │ 功能:                               │
│ • 处理Tile点击                      │    │ • 处理撤回道具                      │
│ • 触发飞入收集槽                    │    │ • 处理洗牌道具                      │
│ • 触发消除检测                      │    │ • 处理移除3个道具                   │
│ • 触发星星动画                      │    │ • 更新道具次数                      │
│ • 检查通关/失败                     │    │                                     │
│                                     │    │                                     │
│ 依赖:                               │    │ 依赖:                               │
│ • TileStack.ts                      │    │ • TileStack.ts                      │
│ • CollectionSlot.ts                 │    │ • CollectionSlot.ts                 │
│ • StarBar.ts                        │    │ • GameState.ts                      │
│ • GameState.ts                      │    │ • EventBus                          │
│ • TileGameLogic.ts                  │    │ • AudioSystem                       │
│ • CollectionSlotManager.ts          │    │                                     │
│ • EventBus                          │    │                                     │
│ • AudioSystem                       │    │                                     │
│                                     │    │                                     │
│ 测试: M-01~M-15, M-34, M-35         │    │ 测试: M-16~M-27                     │
└──────────────────┬──────────────────┘    └──────────────────┬──────────────────┘
                   │                                          │
                   └──────────────────┬───────────────────────┘
                                      │
                                      ▼
═══════════════════════════════════════════════════════════════════════════════════════════
第4层：场景层（整合所有组件和控制器）
═══════════════════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                    Game.ts (主场景)                                      │
│                                    ─────────────────                                     │
│ 功能:                                                                                   │
│ • 创建所有组件 (TileStack, CollectionSlot, StarBar, PropButton, ShopButton, GuideHand) │
│ • 创建所有控制器 (TileInteractionController, PropController)                            │
│ • 初始化布局 (根据横竖屏)                                                               │
│ • 启动开场动画                                                                          │
│ • 监听屏幕旋转                                                                          │
│                                                                                         │
│ 依赖: 所有组件 + 所有控制器 + LayoutManager + AudioSystem                               │
│                                                                                         │
│ 测试: M-28~M-42 (开场动画、引导手指、横竖屏)                                            │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                  Preloader.ts (资源加载)                                 │
│                                  ───────────────────────                                 │
│ 功能: 加载所有图片、音频资源                                                            │
│ 依赖: game-config.ts (资源路径)                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                    main.ts (入口)                                        │
│                                    ──────────────                                        │
│ 功能: 创建Phaser.Game实例，启动Boot场景                                                 │
│ 测试: M-50~M-53 (构建测试)                                                              │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 实现顺序建议

| 阶段 | 层级 | 要实现的脚本 | 对应测试 | 预计时间 |
|------|------|--------------|----------|----------|
| **1** | 第0层 | `game-config.ts`, `layout-config.ts`, `animation-config.ts`, `GameTypes.ts` | C-01~C-06 | 0.5天 |
| **2** | 第1层 | `TileMatchValidator.ts` | U-17~U-18 | 0.5天 |
| **3** | 第1层 | `CollectionSlotManager.ts` | U-01~U-08 | 0.5天 |
| **4** | 第1层 | `TileGameLogic.ts` | U-09~U-16 | 1天 |
| **5** | 第1层 | `GameState.ts` | U-19~U-21 | 0.5天 |
| **6** | 第2层 | `Tile.ts` | P-01~P-03 | 0.5天 |
| **7** | 第2层 | `TileStack.ts` | P-04 | 1天 |
| **8** | 第2层 | `CollectionSlot.ts` | P-05 | 1天 |
| **9** | 第2层 | `StarBar.ts`, `PropButton.ts`, `ShopButton.ts`, `GuideHand.ts` | (手动) | 1天 |
| **10** | 第3层 | `TileInteractionController.ts` | M-01~M-15 | 1天 |
| **11** | 第3层 | `PropController.ts` | M-16~M-27 | 0.5天 |
| **12** | 第4层 | `Game.ts`, `Preloader.ts` | M-28~M-53 | 1天 |

**总计: 约 9 天**

---

### 测试目标清单

---

#### 一、单元测试目标（自动化）

| 编号 | 测试目标 | 测试文件 | 结果 | 备注 |
|------|----------|----------|------|------|
| U-01 | CollectionSlotManager: 空槽时插入到第一个位置 | `CollectionSlotManager.test.ts` | ⬜ | |
| U-02 | CollectionSlotManager: 相同类型插入到相同类型旁边 | `CollectionSlotManager.test.ts` | ⬜ | |
| U-03 | CollectionSlotManager: 不同类型插入到末尾 | `CollectionSlotManager.test.ts` | ⬜ | |
| U-04 | CollectionSlotManager: 没有3个相同时返回null | `CollectionSlotManager.test.ts` | ⬜ | |
| U-05 | CollectionSlotManager: 有3个相同时返回匹配的tiles | `CollectionSlotManager.test.ts` | ⬜ | |
| U-06 | CollectionSlotManager: 6个不同类型时槽满返回true | `CollectionSlotManager.test.ts` | ⬜ | |
| U-07 | CollectionSlotManager: 撤回最后插入的tile | `CollectionSlotManager.test.ts` | ⬜ | |
| U-08 | CollectionSlotManager: 空槽撤回时返回null | `CollectionSlotManager.test.ts` | ⬜ | |
| U-09 | TileGameLogic: 顶层tile可点击 | `TileGameLogic.test.ts` | ⬜ | |
| U-10 | TileGameLogic: 被遮挡的tile不可点击 | `TileGameLogic.test.ts` | ⬜ | |
| U-11 | TileGameLogic: 上层消除后下层变为可点击 | `TileGameLogic.test.ts` | ⬜ | |
| U-12 | TileGameLogic: 顶层亮度为1.0 | `TileGameLogic.test.ts` | ⬜ | |
| U-13 | TileGameLogic: 中层亮度为0.75 | `TileGameLogic.test.ts` | ⬜ | |
| U-14 | TileGameLogic: 底层亮度为0.5 | `TileGameLogic.test.ts` | ⬜ | |
| U-15 | TileGameLogic: 洗牌后tile数量不变 | `TileGameLogic.test.ts` | ⬜ | |
| U-16 | TileGameLogic: 洗牌后位置发生变化 | `TileGameLogic.test.ts` | ⬜ | |
| U-17 | TileMatchValidator: 检测3个相同类型 | `TileMatchValidator.test.ts` | ⬜ | |
| U-18 | TileMatchValidator: 边界情况处理 | `TileMatchValidator.test.ts` | ⬜ | |
| U-19 | GameState: 状态更新正确 | `GameState.test.ts` | ⬜ | |
| U-20 | GameState: 星星计数正确 | `GameState.test.ts` | ⬜ | |
| U-21 | GameState: 道具次数管理正确 | `GameState.test.ts` | ⬜ | |

---

#### 二、配置验证测试目标（自动化）

| 编号 | 测试目标 | 测试文件 | 结果 | 备注 |
|------|----------|----------|------|------|
| C-01 | 每种tile数量是3的倍数 | `game-config.test.ts` | ⬜ | |
| C-02 | 收集槽最大数量为6 | `game-config.test.ts` | ⬜ | |
| C-03 | 动画时长都是正数 | `game-config.test.ts` | ⬜ | |
| C-04 | 亮度值在0-1范围内 | `game-config.test.ts` | ⬜ | |
| C-05 | 资源路径配置完整 | `game-config.test.ts` | ⬜ | |
| C-06 | 布局配置横竖屏都有值 | `layout-config.test.ts` | ⬜ | |

---

#### 三、组件测试目标（Mock Phaser）

| 编号 | 测试目标 | 测试文件 | 结果 | 备注 |
|------|----------|----------|------|------|
| P-01 | Tile: 创建时设置正确的位置 | `Tile.test.ts` | ⬜ | |
| P-02 | Tile: setClickable 更新可点击状态 | `Tile.test.ts` | ⬜ | |
| P-03 | Tile: 亮度设置正确应用 | `Tile.test.ts` | ⬜ | |
| P-04 | TileStack: 正确初始化金字塔布局 | `TileStack.test.ts` | ⬜ | |
| P-05 | CollectionSlot: 正确显示槽位 | `CollectionSlot.test.ts` | ⬜ | |

---

#### 四、手动测试目标（浏览器）

##### 4.1 基础功能

| 编号 | 测试目标 | 结果 | 备注 |
|------|----------|------|------|
| M-01 | Tile 点击响应正常（只有最上层可点击） | ⬜ | |
| M-02 | Tile 点击后放大并上移的反馈动画 | ⬜ | |
| M-03 | Tile 飞入收集槽动画流畅 | ⬜ | |
| M-04 | Tile 飞入后弹跳效果正常 | ⬜ | |
| M-05 | 相同类型Tile自动排列到一起 | ⬜ | |
| M-06 | 3个相同消除正确触发 | ⬜ | |
| M-07 | 消除帧动画特效播放正常 | ⬜ | |
| M-08 | 消除后后面的Tile往前挪动画 | ⬜ | |
| M-09 | 消除后空位出现星星（从小变大） | ⬜ | |
| M-10 | 星星依次出现（从左到右有时间差） | ⬜ | |
| M-11 | 星星飞行到顶部动画正常 | ⬜ | |
| M-12 | 星星到达后放大再缩回 | ⬜ | |
| M-13 | 顶部数字增加时放大再缩回 | ⬜ | |
| M-14 | 上层Tile消除后下层亮度变化 | ⬜ | |
| M-15 | 上层Tile消除后下层变为可点击 | ⬜ | |

##### 4.2 道具功能

| 编号 | 测试目标 | 结果 | 备注 |
|------|----------|------|------|
| M-16 | 撤回道具：最后放入的Tile飞回原位 | ⬜ | |
| M-17 | 撤回道具：使用后次数减少 | ⬜ | |
| M-18 | 撤回道具：次数为0时按钮无反应 | ⬜ | |
| M-19 | 洗牌道具：所有Tile重新随机排列 | ⬜ | |
| M-20 | 洗牌道具：洗牌后层数改变 | ⬜ | |
| M-21 | 洗牌道具：洗牌后亮度正确更新 | ⬜ | |
| M-22 | 洗牌道具：使用后次数减少 | ⬜ | |
| M-23 | 移除3个道具：优先消除槽内相同Tile | ⬜ | |
| M-24 | 移除3个道具：槽空时消除最上层3个 | ⬜ | |
| M-25 | 移除3个道具：产生星星 | ⬜ | |
| M-26 | 移除3个道具：使用后次数减少 | ⬜ | |
| M-27 | 道具按钮右下角显示剩余次数 | ⬜ | |

##### 4.3 游戏流程

| 编号 | 测试目标 | 结果 | 备注 |
|------|----------|------|------|
| M-28 | 开场动画：逐层出现（底层先，顶层后） | ⬜ | |
| M-29 | 开场动画：每层Tile从小变大 | ⬜ | |
| M-30 | 开场动画：同层Tile有微小时间偏移 | ⬜ | |
| M-31 | 引导手指：指向最上层中间的Tile | ⬜ | |
| M-32 | 引导手指：点击任意位置后消失 | ⬜ | |
| M-33 | 引导手指：与开场动画同时出现 | ⬜ | |
| M-34 | 通关：消除次数达到后跳转商城 | ⬜ | |
| M-35 | 失败：槽满后跳转商城 | ⬜ | |
| M-36 | 商城按钮：呼吸效果动画 | ⬜ | |
| M-37 | 商城按钮：点击后直接跳转 | ⬜ | |
| M-38 | 商城按钮：点击时有声音特效 | ⬜ | |

##### 4.4 横竖屏适配

| 编号 | 测试目标 | 结果 | 备注 |
|------|----------|------|------|
| M-39 | 竖屏布局：所有UI位置正确 | ⬜ | |
| M-40 | 横屏布局：所有UI位置正确 | ⬜ | |
| M-41 | 屏幕旋转时平滑过渡 | ⬜ | |
| M-42 | 不同分辨率缩放适配正确 | ⬜ | |

##### 4.5 音效

| 编号 | 测试目标 | 结果 | 备注 |
|------|----------|------|------|
| M-43 | 背景音乐播放正常 | ⬜ | |
| M-44 | Tile点击音效 | ⬜ | |
| M-45 | 消除音效 | ⬜ | |
| M-46 | 撤回音效 | ⬜ | |
| M-47 | 洗牌音效 | ⬜ | |
| M-48 | 星星到达音效 | ⬜ | |
| M-49 | 商城按钮点击音效 | ⬜ | |

##### 4.6 构建测试

| 编号 | 测试目标 | 结果 | 备注 |
|------|----------|------|------|
| M-50 | npm run dev 正常启动 | ⬜ | |
| M-51 | npm run build 构建成功 | ⬜ | |
| M-52 | 构建后单HTML文件可运行 | ⬜ | |
| M-53 | 构建后资源全部内联 | ⬜ | |

---

#### 测试结果图例

| 符号 | 含义 |
|------|------|
| ⬜ | 未测试 |
| ✅ | 通过 |
| ❌ | 失败 |
| ⚠️ | 部分通过/有问题 |
| ⏭️ | 跳过 |

---

### 调试工具与排查策略

---

#### 一、调试工具清单

##### 1.1 Phaser 官方/社区调试插件

| 工具 | 用途 | 安装方式 | 使用场景 |
|------|------|----------|----------|
| **phaser-plugin-debug-draw** | 可视化游戏对象边界、原点、输入区域 | `npm install phaser-plugin-debug-draw` | 检查Tile位置、点击区域 |
| **Chrome DevTools** | 断点调试、性能分析、内存监控 | 浏览器内置 | 通用调试 |
| **Phaser Physics Debug** | 显示物理体边界 | 配置 `arcade: { debug: true }` | 碰撞检测调试 |

##### 1.2 安装 phaser-plugin-debug-draw

```bash
npm install phaser-plugin-debug-draw
```

```typescript
// main.ts 中配置
import DebugDrawPlugin from 'phaser-plugin-debug-draw';

const config: Phaser.Types.Core.GameConfig = {
  // ... 其他配置
  plugins: {
    scene: [
      { 
        key: 'DebugDrawPlugin', 
        plugin: DebugDrawPlugin, 
        mapping: 'debugDraw' 
      }
    ]
  }
};
```

```typescript
// 在场景中使用
create() {
  // 显示所有游戏对象的边界和原点
  this.debugDraw.showPointers = true;  // 显示指针位置
  this.debugDraw.showInput = true;     // 显示可交互区域
  
  // 控制台查看所有选项
  console.log(this.debugDraw);
}
```

##### 1.3 快速加载调试插件（无需安装）

```typescript
// 在 Preloader.ts 中添加
preload() {
  if (process.env.NODE_ENV === 'development') {
    this.load.scenePlugin(
      'PhaserDebugDrawPlugin',
      'https://cdn.jsdelivr.net/npm/phaser-plugin-debug-draw@7.1.0',
      'debugDraw',
      'debugDraw'
    );
  }
}
```

---

#### 二、日志系统设计

##### 2.1 分级日志器

```typescript
// src/game/debug/Logger.ts
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  NONE = 4
}

export enum LogCategory {
  TILE = 'TILE',
  SLOT = 'SLOT',
  ANIM = 'ANIM',
  INPUT = 'INPUT',
  STATE = 'STATE',
  PROP = 'PROP',
  EVENT = 'EVENT'
}

interface LogEntry {
  timestamp: number;
  level: LogLevel;
  category: LogCategory;
  message: string;
  data?: any;
}

class Logger {
  private level: LogLevel = LogLevel.DEBUG;
  private enabledCategories: Set<LogCategory> = new Set(Object.values(LogCategory));
  private history: LogEntry[] = [];
  private maxHistory: number = 1000;

  setLevel(level: LogLevel) {
    this.level = level;
  }

  enableCategory(category: LogCategory) {
    this.enabledCategories.add(category);
  }

  disableCategory(category: LogCategory) {
    this.enabledCategories.delete(category);
  }

  private log(level: LogLevel, category: LogCategory, message: string, data?: any) {
    if (level < this.level || !this.enabledCategories.has(category)) return;

    const entry: LogEntry = {
      timestamp: Date.now(),
      level,
      category,
      message,
      data
    };

    this.history.push(entry);
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }

    const prefix = `[${LogLevel[level]}][${category}]`;
    const style = this.getStyle(level);
    
    if (data !== undefined) {
      console.log(`%c${prefix} ${message}`, style, data);
    } else {
      console.log(`%c${prefix} ${message}`, style);
    }
  }

  private getStyle(level: LogLevel): string {
    switch (level) {
      case LogLevel.DEBUG: return 'color: #888';
      case LogLevel.INFO: return 'color: #0af';
      case LogLevel.WARN: return 'color: #fa0';
      case LogLevel.ERROR: return 'color: #f00; font-weight: bold';
      default: return '';
    }
  }

  debug(category: LogCategory, message: string, data?: any) {
    this.log(LogLevel.DEBUG, category, message, data);
  }

  info(category: LogCategory, message: string, data?: any) {
    this.log(LogLevel.INFO, category, message, data);
  }

  warn(category: LogCategory, message: string, data?: any) {
    this.log(LogLevel.WARN, category, message, data);
  }

  error(category: LogCategory, message: string, data?: any) {
    this.log(LogLevel.ERROR, category, message, data);
  }

  getHistory(category?: LogCategory): LogEntry[] {
    if (category) {
      return this.history.filter(e => e.category === category);
    }
    return [...this.history];
  }

  exportHistory(): string {
    return JSON.stringify(this.history, null, 2);
  }

  clearHistory() {
    this.history = [];
  }
}

export const logger = new Logger();

// 开发环境暴露到全局，方便控制台调试
if (process.env.NODE_ENV === 'development') {
  (window as any).logger = logger;
}
```

##### 2.2 在代码中使用日志

```typescript
// Tile.ts
import { logger, LogCategory } from '../debug/Logger';

export class Tile {
  onClick() {
    logger.info(LogCategory.TILE, `Tile clicked`, {
      id: this.id,
      type: this.type,
      position: { x: this.x, y: this.y },
      layer: this.layer,
      isClickable: this.clickable
    });
  }
}

// CollectionSlotManager.ts
import { logger, LogCategory } from '../debug/Logger';

export class CollectionSlotManager {
  insertTile(tile: TileData): number {
    const beforeState = this.slots.map(t => t.type);
    const index = this.calculateInsertIndex(tile);
    this.slots.splice(index, 0, tile);
    const afterState = this.slots.map(t => t.type);
    
    logger.debug(LogCategory.SLOT, `Tile inserted`, {
      tile: { id: tile.id, type: tile.type },
      insertIndex: index,
      before: beforeState,
      after: afterState
    });
    
    return index;
  }
}
```

---

#### 三、状态快照与比对

##### 3.1 状态快照系统

```typescript
// src/game/debug/StateSnapshot.ts
interface GameSnapshot {
  timestamp: number;
  frame: number;
  tiles: {
    id: number;
    type: string;
    x: number;
    y: number;
    layer: number;
    clickable: boolean;
    brightness: number;
  }[];
  slots: {
    index: number;
    tileId: number | null;
    tileType: string | null;
  }[];
  gameState: {
    stars: number;
    undoCount: number;
    shuffleCount: number;
    removeCount: number;
    isGameOver: boolean;
    isWin: boolean;
  };
  lastAction: string;
}

class StateSnapshotManager {
  private snapshots: GameSnapshot[] = [];
  private maxSnapshots: number = 100;
  private frameCount: number = 0;

  capture(
    tiles: any[],
    slots: any[],
    gameState: any,
    lastAction: string
  ): GameSnapshot {
    const snapshot: GameSnapshot = {
      timestamp: Date.now(),
      frame: this.frameCount++,
      tiles: tiles.map(t => ({
        id: t.id,
        type: t.type,
        x: t.x,
        y: t.y,
        layer: t.layer,
        clickable: t.clickable,
        brightness: t.brightness
      })),
      slots: slots.map((s, i) => ({
        index: i,
        tileId: s?.id ?? null,
        tileType: s?.type ?? null
      })),
      gameState: {
        stars: gameState.stars,
        undoCount: gameState.undoCount,
        shuffleCount: gameState.shuffleCount,
        removeCount: gameState.removeCount,
        isGameOver: gameState.isGameOver,
        isWin: gameState.isWin
      },
      lastAction
    };

    this.snapshots.push(snapshot);
    if (this.snapshots.length > this.maxSnapshots) {
      this.snapshots.shift();
    }

    return snapshot;
  }

  getLatest(): GameSnapshot | null {
    return this.snapshots[this.snapshots.length - 1] ?? null;
  }

  getAll(): GameSnapshot[] {
    return [...this.snapshots];
  }

  compare(index1: number, index2: number): object {
    const s1 = this.snapshots[index1];
    const s2 = this.snapshots[index2];
    if (!s1 || !s2) return { error: 'Invalid snapshot index' };

    return {
      frame: { before: s1.frame, after: s2.frame },
      tilesChanged: this.diffTiles(s1.tiles, s2.tiles),
      slotsChanged: this.diffSlots(s1.slots, s2.slots),
      stateChanged: this.diffState(s1.gameState, s2.gameState),
      action: s2.lastAction
    };
  }

  private diffTiles(before: any[], after: any[]): object[] {
    const changes: object[] = [];
    const beforeMap = new Map(before.map(t => [t.id, t]));
    const afterMap = new Map(after.map(t => [t.id, t]));

    afterMap.forEach((tile, id) => {
      const prev = beforeMap.get(id);
      if (!prev) {
        changes.push({ type: 'added', tile });
      } else if (JSON.stringify(prev) !== JSON.stringify(tile)) {
        changes.push({ type: 'changed', before: prev, after: tile });
      }
    });

    beforeMap.forEach((tile, id) => {
      if (!afterMap.has(id)) {
        changes.push({ type: 'removed', tile });
      }
    });

    return changes;
  }

  private diffSlots(before: any[], after: any[]): object[] {
    const changes: object[] = [];
    for (let i = 0; i < Math.max(before.length, after.length); i++) {
      if (JSON.stringify(before[i]) !== JSON.stringify(after[i])) {
        changes.push({ index: i, before: before[i], after: after[i] });
      }
    }
    return changes;
  }

  private diffState(before: any, after: any): object {
    const changes: any = {};
    Object.keys(after).forEach(key => {
      if (before[key] !== after[key]) {
        changes[key] = { before: before[key], after: after[key] };
      }
    });
    return changes;
  }

  exportToFile(): void {
    const data = JSON.stringify(this.snapshots, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `game-snapshots-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

export const snapshotManager = new StateSnapshotManager();

if (process.env.NODE_ENV === 'development') {
  (window as any).snapshotManager = snapshotManager;
}
```

##### 3.2 使用快照进行调试

```typescript
// 在关键操作后捕获快照
class TileInteractionController {
  handleTileClick(tile: Tile) {
    // 操作前快照
    snapshotManager.capture(
      this.tileStack.getAllTiles(),
      this.slotManager.getSlots(),
      this.gameState.getState(),
      `BEFORE_CLICK_TILE_${tile.id}`
    );

    // 执行操作
    this.processClick(tile);

    // 操作后快照
    snapshotManager.capture(
      this.tileStack.getAllTiles(),
      this.slotManager.getSlots(),
      this.gameState.getState(),
      `AFTER_CLICK_TILE_${tile.id}`
    );
  }
}

// 控制台调试命令
// > snapshotManager.getAll()                    // 查看所有快照
// > snapshotManager.compare(0, 1)               // 比对两个快照
// > snapshotManager.exportToFile()              // 导出到文件
```

---

#### 四、VSCode 断点调试配置

##### 4.1 配置 launch.json

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug in Chrome",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}",
      "sourceMaps": true,
      "sourceMapPathOverrides": {
        "webpack:///./~/*": "${workspaceFolder}/node_modules/*",
        "webpack:///./*": "${workspaceFolder}/*"
      }
    },
    {
      "name": "Debug Vitest Tests",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/vitest/vitest.mjs",
      "args": ["run", "--reporter=verbose"],
      "console": "integratedTerminal",
      "cwd": "${workspaceFolder}",
      "sourceMaps": true
    },
    {
      "name": "Debug Current Test File",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/vitest/vitest.mjs",
      "args": ["run", "${relativeFile}", "--reporter=verbose"],
      "console": "integratedTerminal",
      "cwd": "${workspaceFolder}",
      "sourceMaps": true
    }
  ]
}
```

##### 4.2 确保 sourcemap 开启

```typescript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    sourcemap: true  // 生产环境也生成 sourcemap（调试用）
  },
  // 开发环境默认开启 sourcemap
});
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "sourceMap": true,
    // ...
  }
}
```

##### 4.3 断点调试流程

```
1. 在代码中设置断点（点击行号左侧）
2. 按 F5 启动调试（选择 "Debug in Chrome"）
3. 浏览器打开后，操作游戏触发断点
4. 在 VSCode 中查看变量、调用栈、监视表达式
```

---

#### 五、游戏内调试面板

##### 5.1 可视化调试面板

```typescript
// src/game/debug/DebugPanel.ts
export class DebugPanel {
  private scene: Phaser.Scene;
  private container: Phaser.GameObjects.Container;
  private texts: Map<string, Phaser.GameObjects.Text> = new Map();
  private visible: boolean = true;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.container = scene.add.container(10, 10);
    this.container.setDepth(9999);
    this.container.setScrollFactor(0);

    this.createBackground();
    this.setupKeyboardToggle();
  }

  private createBackground() {
    const bg = this.scene.add.rectangle(0, 0, 300, 200, 0x000000, 0.7);
    bg.setOrigin(0, 0);
    this.container.add(bg);
  }

  private setupKeyboardToggle() {
    this.scene.input.keyboard?.on('keydown-F1', () => {
      this.visible = !this.visible;
      this.container.setVisible(this.visible);
    });
  }

  addWatch(key: string, getValue: () => string) {
    const y = 10 + this.texts.size * 20;
    const text = this.scene.add.text(10, y, '', {
      fontSize: '14px',
      color: '#00ff00',
      fontFamily: 'monospace'
    });
    this.container.add(text);
    this.texts.set(key, text);

    this.scene.time.addEvent({
      delay: 100,
      loop: true,
      callback: () => {
        if (this.visible) {
          text.setText(`${key}: ${getValue()}`);
        }
      }
    });
  }

  log(message: string, color: string = '#ffffff') {
    console.log(`[DebugPanel] ${message}`);
  }
}

// 使用示例
// Game.ts
create() {
  if (process.env.NODE_ENV === 'development') {
    this.debugPanel = new DebugPanel(this);
    
    this.debugPanel.addWatch('FPS', () => 
      Math.round(this.game.loop.actualFps).toString()
    );
    this.debugPanel.addWatch('Tiles', () => 
      this.tileStack.getTileCount().toString()
    );
    this.debugPanel.addWatch('Slots', () => 
      `${this.slotManager.getSlotCount()}/6`
    );
    this.debugPanel.addWatch('Stars', () => 
      this.gameState.getStars().toString()
    );
    this.debugPanel.addWatch('Clickable', () => 
      this.tileStack.getClickableTiles().length.toString()
    );
  }
}
```

##### 5.2 可视化遮挡关系

```typescript
// src/game/debug/TileDebugOverlay.ts
export class TileDebugOverlay {
  private scene: Phaser.Scene;
  private graphics: Phaser.GameObjects.Graphics;
  private enabled: boolean = false;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.graphics = scene.add.graphics();
    this.graphics.setDepth(9998);

    scene.input.keyboard?.on('keydown-F2', () => {
      this.enabled = !this.enabled;
      this.graphics.clear();
    });
  }

  update(tiles: Tile[]) {
    if (!this.enabled) return;

    this.graphics.clear();

    tiles.forEach(tile => {
      const color = tile.isClickable() ? 0x00ff00 : 0xff0000;
      const alpha = tile.isClickable() ? 0.3 : 0.5;

      this.graphics.fillStyle(color, alpha);
      this.graphics.fillRect(
        tile.x - tile.width / 2,
        tile.y - tile.height / 2,
        tile.width,
        tile.height
      );

      this.graphics.lineStyle(2, color, 1);
      this.graphics.strokeRect(
        tile.x - tile.width / 2,
        tile.y - tile.height / 2,
        tile.width,
        tile.height
      );

      // 显示层级数字
      const text = this.scene.add.text(tile.x, tile.y, `L${tile.layer}`, {
        fontSize: '12px',
        color: '#ffffff'
      }).setOrigin(0.5);
      
      this.scene.time.delayedCall(100, () => text.destroy());
    });
  }
}
```

---

#### 六、期望行为对照表

##### 6.1 核心逻辑期望行为

| 操作 | 输入 | 期望输出 | 验证方法 |
|------|------|----------|----------|
| 点击顶层Tile | tile.layer = 3, clickable = true | Tile飞入槽，原位置空出 | 快照比对 |
| 点击被遮挡Tile | tile.layer = 1, clickable = false | 无反应 | 日志无 TILE_CLICKED |
| 插入相同类型 | 槽: [A, B], 插入: A | 槽: [A, A, B] | 单元测试 |
| 3消触发 | 槽: [A, A, A] | 3个A消除，产生3星星 | 快照比对 |
| 槽满失败 | 槽: [A, B, C, D, E, F] | 跳转商城 | 日志 GAME_OVER |
| 撤回 | 最后插入tile_5 | tile_5飞回原位 | 快照比对原位置 |
| 洗牌 | 所有Tile位置 | 位置全部改变，数量不变 | 快照比对 |

##### 6.2 动画期望行为

| 动画 | 触发条件 | 期望效果 | 验证方法 |
|------|----------|----------|----------|
| 点击反馈 | Tile被点击 | scale: 1→1.1, y: -10 | 目视 + 日志 |
| 飞入槽 | 点击后 | 从原位飞到槽位，duration: 300ms | 目视 + 日志 |
| 弹跳 | 飞入完成 | scale: 1→1.1→1 | 目视 |
| 消除特效 | 3消触发 | 帧动画播放 | 目视 |
| 星星出现 | 消除后 | 从小变大，依次出现 | 目视 |
| 星星飞行 | 出现后 | 飞到顶部，放大缩回 | 目视 |

##### 6.3 调试检查清单

```markdown
## 每次测试前检查

### 控制台检查
- [ ] 打开 Chrome DevTools (F12)
- [ ] 切换到 Console 标签
- [ ] 清空之前的日志
- [ ] 设置日志过滤（如只看 [TILE] 或 [SLOT]）

### 调试工具检查
- [ ] F1 打开调试面板
- [ ] F2 打开遮挡可视化
- [ ] 确认 FPS 显示正常

### 操作后检查
- [ ] 查看控制台日志是否符合预期
- [ ] 查看快照变化是否正确
- [ ] 目视动画效果是否正常
```

---

#### 七、协作调试流程（AI + 人）

##### 7.1 分工说明

| 角色 | 能做的事 | 不能做的事 |
|------|----------|-----------|
| **AI** | 写代码、运行命令、分析错误、修复代码 | 看浏览器画面、点击操作、目视判断 |
| **人** | 操作浏览器、看画面效果、复制控制台输出 | - |

##### 7.2 问题上报模板

当遇到问题需要协作时，AI 会按以下格式告诉你：

```
┌─────────────────────────────────────────────────────────────────┐
│                        🔴 遇到问题                              │
├─────────────────────────────────────────────────────────────────┤
│ 【发生了什么】                                                  │
│   描述当前的问题现象                                            │
│                                                                 │
│ 【我的分析】                                                    │
│   可能的原因 1、2、3...                                         │
│                                                                 │
│ 【我准备怎么做】                                                │
│   我会执行的操作步骤                                            │
│                                                                 │
│ 【需要你做什么】                                                │
│   具体的操作指令（如：打开浏览器、按F12、点击某处）             │
│                                                                 │
│ 【需要你告诉我什么】                                            │
│   需要你反馈的信息（如：控制台输出、看到的现象、截图）          │
└─────────────────────────────────────────────────────────────────┘
```

##### 7.3 常见协作场景

**场景1：编译/测试失败（AI 独立处理）**
```
AI：运行测试发现3个失败
AI：分析错误原因
AI：修复代码
AI：重新运行测试
AI：全部通过 ✅
→ 不需要你参与
```

**场景2：浏览器显示异常（需要协作）**
```
┌─────────────────────────────────────────────────────────────────┐
│ 【发生了什么】                                                  │
│   Tile 点击后没有飞入收集槽                                     │
│                                                                 │
│ 【我的分析】                                                    │
│   1. 可能是动画没触发                                           │
│   2. 可能是目标坐标计算错误                                     │
│   3. 可能是事件监听没绑定                                       │
│                                                                 │
│ 【我准备怎么做】                                                │
│   在点击处理函数中添加日志，输出关键数据                        │
│                                                                 │
│ 【需要你做什么】                                                │
│   1. 刷新浏览器页面                                             │
│   2. 按 F12 打开控制台                                          │
│   3. 点击任意一个 Tile                                          │
│                                                                 │
│ 【需要你告诉我什么】                                            │
│   控制台输出的内容（复制粘贴给我）                              │
└─────────────────────────────────────────────────────────────────┘
```

**场景3：动画效果不对（需要协作）**
```
┌─────────────────────────────────────────────────────────────────┐
│ 【发生了什么】                                                  │
│   消除动画播放了，但星星没有飞到顶部                            │
│                                                                 │
│ 【我的分析】                                                    │
│   1. 星星创建了但位置不对                                       │
│   2. 飞行动画没触发                                             │
│   3. 目标坐标错误                                               │
│                                                                 │
│ 【我准备怎么做】                                                │
│   检查星星飞行动画的代码，添加坐标日志                          │
│                                                                 │
│ 【需要你做什么】                                                │
│   1. 刷新页面                                                   │
│   2. 凑齐3个相同的Tile触发消除                                  │
│   3. 观察星星的行为                                             │
│                                                                 │
│ 【需要你告诉我什么】                                            │
│   1. 星星有没有出现？                                           │
│   2. 出现在什么位置？                                           │
│   3. 有没有移动？往哪个方向？                                   │
│   4. 控制台有没有报错？                                         │
└─────────────────────────────────────────────────────────────────┘
```

**场景4：控制台报错（需要协作）**
```
┌─────────────────────────────────────────────────────────────────┐
│ 【发生了什么】                                                  │
│   游戏启动后白屏                                                │
│                                                                 │
│ 【我的分析】                                                    │
│   可能是 JavaScript 运行时错误导致                              │
│                                                                 │
│ 【我准备怎么做】                                                │
│   根据错误信息定位问题代码                                      │
│                                                                 │
│ 【需要你做什么】                                                │
│   1. 按 F12 打开控制台                                          │
│   2. 切换到 Console 标签                                        │
│   3. 查看红色的错误信息                                         │
│                                                                 │
│ 【需要你告诉我什么】                                            │
│   把红色错误信息完整复制给我，包括：                            │
│   - 错误类型（如 TypeError, ReferenceError）                    │
│   - 错误消息                                                    │
│   - 文件名和行号（如 Game.ts:123）                              │
└─────────────────────────────────────────────────────────────────┘
```

##### 7.4 你的快速操作指南

| 我说的指令 | 你要做的操作 |
|-----------|-------------|
| "刷新页面" | 浏览器按 F5 或 Cmd+R |
| "打开控制台" | 按 F12，点击 Console 标签 |
| "清空控制台" | 在控制台点击 🚫 图标 |
| "复制控制台输出" | 选中文字，Cmd+C，粘贴给我 |
| "点击 Tile" | 在游戏中点击任意方块 |
| "触发消除" | 点击3个相同类型的Tile |
| "截图" | Cmd+Shift+4 截图，发给我 |
| "看网络请求" | F12 → Network 标签 |

##### 7.5 信息反馈模板

当你需要反馈信息时，可以用这个格式：

```
【操作】我做了什么
【现象】我看到了什么
【控制台】（如果有输出，粘贴在这里）
【其他】任何你觉得相关的信息
```

示例：
```
【操作】点击了最上层的红色Tile
【现象】Tile变大了一下，但没有飞走，还在原位
【控制台】
[INFO][TILE] Tile clicked { id: 5, type: 'red', layer: 3 }
[DEBUG][SLOT] Insert position: 0
[ERROR] Cannot read property 'x' of undefined at CollectionSlot.ts:45
【其他】其他Tile也点不动了
```

---

#### 八、编译失败排查策略

##### 8.1 TypeScript 编译错误

| 错误类型 | 示例 | 排查方法 |
|----------|------|----------|
| 类型不匹配 | `Type 'string' is not assignable to type 'number'` | 检查变量声明和赋值 |
| 属性不存在 | `Property 'xxx' does not exist on type 'YYY'` | 检查接口定义，添加属性 |
| 模块找不到 | `Cannot find module './xxx'` | 检查文件路径和导出 |
| 参数错误 | `Expected 2 arguments, but got 1` | 检查函数签名 |

##### 8.2 运行时错误

| 错误类型 | 示例 | 排查方法 |
|----------|------|----------|
| undefined | `Cannot read property 'x' of undefined` | 添加空值检查，打印变量 |
| null | `Cannot read property 'x' of null` | 检查初始化顺序 |
| 类型错误 | `xxx is not a function` | 检查对象类型，打印 typeof |
| 范围错误 | `Maximum call stack size exceeded` | 检查递归终止条件 |

##### 8.3 排查命令

```bash
# TypeScript 类型检查
npx tsc --noEmit

# 查看详细错误
npx tsc --noEmit --pretty

# 只检查特定文件
npx tsc --noEmit src/game/logic/CollectionSlotManager.ts

# 运行单个测试文件
npx vitest run src/game/logic/__tests__/CollectionSlotManager.test.ts

# 运行测试并显示详细输出
npx vitest run --reporter=verbose

# 监视模式运行测试
npx vitest watch
```

---

#### 九、调试文件结构

```
src/
└── game/
    └── debug/                    # 调试工具目录
        ├── Logger.ts             # 分级日志系统
        ├── StateSnapshot.ts      # 状态快照管理
        ├── DebugPanel.ts         # 游戏内调试面板
        ├── TileDebugOverlay.ts   # Tile遮挡可视化
        └── index.ts              # 统一导出

.vscode/
└── launch.json                   # VSCode 调试配置

debug-output/                     # 调试输出目录（gitignore）
├── snapshots/                    # 状态快照文件
│   └── game-snapshots-xxx.json
└── logs/                         # 日志导出
    └── game-logs-xxx.json
```

---

#### 十、调试快捷键汇总

| 快捷键 | 功能 | 说明 |
|--------|------|------|
| **F1** | 切换调试面板 | 显示/隐藏游戏内调试信息 |
| **F2** | 切换遮挡可视化 | 显示Tile的可点击状态 |
| **F5** | 启动VSCode调试 | 需要先配置 launch.json |
| **F12** | 打开DevTools | Chrome 开发者工具 |
| **Ctrl+Shift+I** | 打开DevTools | 备用快捷键 |

---

#### 十一、控制台调试命令速查

```javascript
// 查看日志历史
logger.getHistory()
logger.getHistory('TILE')  // 只看 TILE 相关

// 导出日志
logger.exportHistory()

// 设置日志级别
logger.setLevel(1)  // 0=DEBUG, 1=INFO, 2=WARN, 3=ERROR

// 禁用某类日志
logger.disableCategory('ANIM')

// 查看状态快照
snapshotManager.getAll()
snapshotManager.getLatest()
snapshotManager.compare(0, 1)

// 导出快照
snapshotManager.exportToFile()

// 查看 Phaser 游戏对象
game.scene.scenes[0].children.list

// 查看特定对象
game.scene.scenes[0].tileStack
```

---

## 第一部分：Sudoku 项目程序周期分析

### 1.1 整体架构

```
┌─────────────────────────────────────────────────────────────────┐
│                         main.ts                                  │
│                    (Phaser Game 入口)                            │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Scene 生命周期                              │
│  Boot → Preloader → Game → GameOver                             │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 启动流程调用链

```
StartGame(parent)
    │
    ├── getCanvasSizeForCurrentOrientation()  // 检测屏幕方向
    ├── getBaseConfig()                        // 获取基础配置
    └── new Phaser.Game(config)                // 创建游戏实例
            │
            └── 自动启动 Boot 场景
```

### 1.3 场景流程

#### Boot 场景
```
Boot.preload()
    └── (空，可加载启动画面资源)

Boot.create()
    └── this.scene.start('Preloader')
```

#### Preloader 场景
```
Preloader.init()
    └── 设置透明背景

Preloader.preload()
    ├── 加载所有图片资源（棋盘、数字、背景、UI）
    ├── 加载音频资源
    └── 设置加载监听器
            ├── onLoadProgress()
            ├── onFileComplete()
            ├── onLoadError()
            └── onLoadComplete()
                    └── validateLoadedAssets()

Preloader.create()
    └── this.scene.start('Game')
```

#### Game 场景（核心）
```
Game.create()
    │
    ├── initializeCoreManagers()
    │       ├── LayoutManager.getInstance()
    │       ├── OrientationManager.getInstance()
    │       ├── AssetManager.getInstance()
    │       ├── new UIManager(this)
    │       ├── new SudokuGame()
    │       └── EventBus.on(SCENE_CHANGE)
    │
    ├── initializeInteractionSystems()
    │       ├── new EventSystem()
    │       ├── new InputSystem()
    │       ├── new InteractionController()
    │       ├── new GameFlowController()
    │       ├── new FeedbackController()
    │       └── new AnimationManager()
    │
    ├── initializeGuideAndAudioSystems()
    │       ├── new GuideSystem()
    │       ├── new GuideAnimations()
    │       └── new AudioSystem()
    │
    ├── initializeGameLogic()
    │       └── sudokuGame.loadLevel()
    │
    ├── createGameInterface()
    │       ├── createTitle()
    │       ├── createGameBoard()
    │       ├── createStarBoard()
    │       ├── createNumberSelector()
    │       ├── createDragHandler()
    │       ├── createUIButtons()
    │       └── initializeHighlightSystem()
    │
    ├── establishSystemConnections()
    │       ├── setupClickInteraction()
    │       ├── connectInputToInteraction()
    │       ├── connectInteractionToFlow()
    │       ├── connectFlowToFeedback()
    │       ├── connectFeedbackToUI()
    │       ├── connectGuideAndAudioSystems()
    │       └── setupGlobalEventListeners()
    │
    ├── updateLayout()
    │
    └── startGameFlow()
            ├── loadCurrentLevel()
            └── startGuideAndTutorial()
```

### 1.4 核心系统交互图

```
┌──────────────────────────────────────────────────────────────────────────┐
│                              EventBus                                     │
│                         (全局事件总线)                                    │
└──────────────────────────────────────────────────────────────────────────┘
        ▲                    ▲                    ▲                    ▲
        │                    │                    │                    │
┌───────┴───────┐   ┌───────┴───────┐   ┌───────┴───────┐   ┌───────┴───────┐
│  InputSystem  │   │ GameFlowCtrl  │   │ FeedbackCtrl  │   │  AudioSystem  │
│   (输入处理)   │   │  (流程控制)   │   │  (反馈控制)   │   │   (音效)      │
└───────────────┘   └───────────────┘   └───────────────┘   └───────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ Interaction   │   │  GameState    │   │ HighlightSys  │
│  Controller   │   │   Manager     │   │   (高亮)      │
└───────────────┘   └───────────────┘   └───────────────┘
        │                    │
        ▼                    ▼
┌───────────────┐   ┌───────────────┐
│ ClickInteract │   │  SudokuGame   │
│   Manager     │   │   (逻辑)      │
└───────────────┘   └───────────────┘
```

### 1.5 用户交互调用链

```
用户点击格子
    │
    ├── InputSystem.onPointerDown()
    │       └── 发送 pointer_down 事件
    │
    ├── SudokuBoard.onCellClick()
    │       └── emit('cellClick', {row, col})
    │
    ├── InteractionController.handleCellClick()
    │       └── ClickInteractionManager.handleCellClick()
    │               │
    │               ├── SelectionStateManager.selectCell()
    │               ├── HighlightSystem.highlightCell()
    │               └── GuideSystem.updateGuide()
    │
    └── 用户选择数字
            │
            └── ClickInteractionManager.handleNumberClick()
                    │
                    ├── validatePlacement()
                    │       └── SudokuValidator.validate()
                    │
                    ├── 正确放置
                    │       ├── SudokuGame.placeNumber()
                    │       ├── FeedbackController.showSuccess()
                    │       ├── AudioSystem.playSound(CORRECT)
                    │       ├── AnimationManager.playPlacement()
                    │       └── GameStateManager.updateScore()
                    │
                    └── 错误放置
                            ├── FeedbackController.showError()
                            ├── AudioSystem.playSound(ERROR)
                            └── AnimationManager.playError()
```

---

## 第二部分：Tile Explore 程序周期设计

### 2.1 文件结构设计

```
src/
├── game/
│   ├── animations/
│   │   └── AnimationManager.ts          # 动画管理器
│   │
│   ├── audio/
│   │   └── AudioSystem.ts               # 音效系统
│   │
│   ├── components/
│   │   ├── TileStack.ts                 # Tile堆叠区组件
│   │   ├── Tile.ts                      # 单个Tile组件
│   │   ├── CollectionSlot.ts            # 收集槽组件
│   │   ├── StarBar.ts                   # 顶部星星条组件
│   │   ├── PropButton.ts                # 道具按钮组件
│   │   ├── ShopButton.ts                # 商城按钮组件
│   │   └── GuideHand.ts                 # 引导手指组件
│   │
│   ├── config/
│   │   ├── game-config.ts               # 游戏配置（统一配置文件）
│   │   ├── layout-config.ts             # 布局配置
│   │   └── animation-config.ts          # 动画配置
│   │
│   ├── controllers/
│   │   ├── GameFlowController.ts        # 游戏流程控制器
│   │   ├── TileInteractionController.ts # Tile交互控制器
│   │   └── PropController.ts            # 道具控制器
│   │
│   ├── logic/
│   │   ├── TileGameLogic.ts             # 核心游戏逻辑
│   │   ├── TileMatchValidator.ts        # 匹配验证器
│   │   ├── CollectionSlotManager.ts     # 收集槽管理
│   │   └── GameState.ts                 # 游戏状态管理
│   │
│   ├── managers/
│   │   ├── LayoutManager.ts             # 布局管理器
│   │   ├── OrientationManager.ts        # 横竖屏管理器
│   │   └── AssetManager.ts              # 资源管理器
│   │
│   ├── scenes/
│   │   ├── Boot.ts                      # 启动场景
│   │   ├── Preloader.ts                 # 预加载场景
│   │   ├── Game.ts                      # 主游戏场景
│   │   └── GameOver.ts                  # 结束场景（跳转商城）
│   │
│   ├── systems/
│   │   ├── EventSystem.ts               # 事件系统
│   │   └── InputSystem.ts               # 输入系统
│   │
│   ├── types/
│   │   └── GameTypes.ts                 # 类型定义
│   │
│   ├── EventBus.ts                      # 事件总线
│   └── main.ts                          # 游戏入口
│
└── assets/
    ├── images/
    │   ├── tiles/                       # Tile图片
    │   ├── ui/                          # UI图片
    │   └── effects/                     # 特效图片
    └── audio/                           # 音效文件
```

### 2.2 启动流程调用链

```
StartGame(parent)
    │
    ├── getCanvasSizeForCurrentOrientation()
    ├── getBaseConfig()
    └── new Phaser.Game(config)
            │
            └── Boot 场景启动
```

### 2.3 场景流程设计

#### Boot 场景
```
Boot.create()
    └── this.scene.start('Preloader')
```

#### Preloader 场景
```
Preloader.preload()
    │
    ├── 加载配置文件
    │       └── loadGameConfig()
    │
    ├── 加载Tile图片（根据配置）
    │       └── loadTileImages()
    │
    ├── 加载UI图片
    │       ├── 收集槽外框
    │       ├── 收集槽槽位
    │       ├── 道具按钮（3个）
    │       ├── 道具次数小图
    │       ├── 商城按钮
    │       ├── 顶部条
    │       ├── 星星图标
    │       └── 背景图
    │
    ├── 加载特效资源
    │       ├── 消除帧动画
    │       └── 引导手指动画
    │
    └── 加载音效
            ├── 点击音效
            ├── 消除音效
            ├── 撤回音效
            ├── 洗牌音效
            ├── 星星到达音效
            └── 背景音乐

Preloader.create()
    └── this.scene.start('Game')
```

#### Game 场景（核心）
```
Game.create()
    │
    ├── initializeCoreManagers()
    │       ├── LayoutManager.getInstance()
    │       ├── OrientationManager.getInstance()
    │       ├── AssetManager.getInstance()
    │       └── EventBus.on(SCENE_CHANGE)
    │
    ├── initializeGameLogic()
    │       ├── new TileGameLogic()
    │       ├── new CollectionSlotManager()
    │       ├── new TileMatchValidator()
    │       └── GameState.initialize()
    │
    ├── initializeSystems()
    │       ├── new EventSystem()
    │       ├── new InputSystem()
    │       ├── new AnimationManager()
    │       └── new AudioSystem()
    │
    ├── initializeControllers()
    │       ├── new GameFlowController()
    │       ├── new TileInteractionController()
    │       └── new PropController()
    │
    ├── createGameInterface()
    │       ├── createBackground()
    │       ├── createStarBar()
    │       ├── createTileStack()
    │       ├── createCollectionSlot()
    │       ├── createPropButtons()
    │       ├── createShopButton()
    │       └── createGuideHand()
    │
    ├── establishSystemConnections()
    │       ├── connectTileInteraction()
    │       ├── connectPropActions()
    │       ├── connectFlowEvents()
    │       └── setupGlobalEventListeners()
    │
    ├── updateLayout()
    │
    └── startGameFlow()
            ├── playOpeningAnimation()
            └── showGuideHand()
```

### 2.4 核心系统交互图

```
┌──────────────────────────────────────────────────────────────────────────┐
│                              EventBus                                     │
│                         (全局事件总线)                                    │
│                                                                          │
│  事件类型:                                                                │
│  - TILE_CLICKED          Tile被点击                                      │
│  - TILE_COLLECTED        Tile飞入收集槽                                  │
│  - TILES_MATCHED         3个Tile匹配消除                                 │
│  - SLOT_FULL             收集槽满了（失败）                               │
│  - GAME_COMPLETE         游戏完成（通关）                                 │
│  - PROP_USED             道具使用                                        │
│  - STAR_COLLECTED        星星收集                                        │
│  - ORIENTATION_CHANGE    屏幕方向变化                                    │
│  - PLAY_SOUND            播放音效                                        │
└──────────────────────────────────────────────────────────────────────────┘
        ▲                    ▲                    ▲                    ▲
        │                    │                    │                    │
┌───────┴───────┐   ┌───────┴───────┐   ┌───────┴───────┐   ┌───────┴───────┐
│  InputSystem  │   │ GameFlowCtrl  │   │  PropCtrl     │   │  AudioSystem  │
│   (输入处理)   │   │  (流程控制)   │   │  (道具控制)   │   │   (音效)      │
└───────────────┘   └───────────────┘   └───────────────┘   └───────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ TileInteract  │   │  GameState    │   │ TileGameLogic │
│  Controller   │   │   Manager     │   │   (逻辑)      │
└───────────────┘   └───────────────┘   └───────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│  TileStack    │   │ CollectionSlot│   │ TileMatch     │
│   (堆叠区)    │   │   (收集槽)    │   │  Validator    │
└───────────────┘   └───────────────┘   └───────────────┘
```

### 2.5 用户交互调用链

#### Tile 点击流程
```
用户点击 Tile
    │
    ├── InputSystem.onPointerDown()
    │
    ├── Tile.onPointerDown()
    │       │
    │       ├── 检查是否可点击（未被遮挡）
    │       │       └── TileStack.isTileClickable(tile)
    │       │
    │       └── 可点击 → emit('TILE_CLICKED', tile)
    │
    ├── TileInteractionController.onTileClicked()
    │       │
    │       ├── 隐藏引导手指
    │       │       └── GuideHand.hide()
    │       │
    │       ├── 播放点击动画（变大+上移）
    │       │       └── AnimationManager.playTileClick(tile)
    │       │
    │       ├── 播放点击音效
    │       │       └── AudioSystem.playSound('click')
    │       │
    │       ├── 计算收集槽目标位置
    │       │       └── CollectionSlotManager.getInsertPosition(tile.type)
    │       │
    │       ├── 播放飞入动画
    │       │       └── AnimationManager.playTileFlyToSlot(tile, targetPos)
    │       │
    │       └── 更新堆叠区状态
    │               └── TileStack.removeTile(tile)
    │                       └── 更新下层Tile亮度和可点击状态
    │
    ├── CollectionSlotManager.insertTile(tile)
    │       │
    │       ├── 其他Tile往后挪动
    │       │       └── AnimationManager.playSlotShift()
    │       │
    │       ├── 播放落地弹跳动画
    │       │       └── AnimationManager.playTileBounce(tile)
    │       │
    │       └── 检查是否有3个相同
    │               └── TileMatchValidator.checkMatch()
    │
    └── 匹配检查结果
            │
            ├── 有3个相同 → 消除流程
            │       │
            │       ├── 播放消除特效
            │       │       └── AnimationManager.playMatchEffect()
            │       │
            │       ├── 播放消除音效
            │       │       └── AudioSystem.playSound('match')
            │       │
            │       ├── 后面Tile往前挪
            │       │       └── AnimationManager.playSlotShiftForward()
            │       │
            │       ├── 空位显示星星
            │       │       └── StarBar.showStarsInSlot(count)
            │       │
            │       ├── 星星飞到顶部
            │       │       └── AnimationManager.playStarFly()
            │       │
            │       ├── 更新星星数字
            │       │       └── StarBar.updateCount()
            │       │
            │       └── 检查是否通关
            │               └── GameFlowController.checkWinCondition()
            │
            ├── 槽满了（6个不同）→ 失败流程
            │       └── GameFlowController.onGameFail()
            │               └── download() // 跳转商城
            │
            └── 未满且无匹配 → 继续游戏
```

#### 道具使用流程

##### 撤回道具
```
用户点击撤回按钮
    │
    ├── PropButton.onPointerDown()
    │       └── 播放按钮放大动画
    │
    ├── PropButton.onPointerUp()
    │       │
    │       ├── 检查剩余次数
    │       │       └── PropController.canUseUndo()
    │       │
    │       └── 可用 → emit('PROP_USED', 'undo')
    │
    └── PropController.useUndo()
            │
            ├── 获取最后放入的Tile
            │       └── CollectionSlotManager.getLastTile()
            │
            ├── 播放飞回动画
            │       └── AnimationManager.playTileFlyBack(tile, originalPos)
            │
            ├── 播放撤回音效
            │       └── AudioSystem.playSound('undo')
            │
            ├── 更新收集槽
            │       └── CollectionSlotManager.removeTile(tile)
            │
            ├── 更新堆叠区
            │       └── TileStack.restoreTile(tile)
            │
            └── 减少道具次数
                    └── PropController.decrementUndo()
```

##### 洗牌道具
```
用户点击洗牌按钮
    │
    └── PropController.useShuffle()
            │
            ├── 获取所有堆叠区Tile
            │       └── TileStack.getAllTiles()
            │
            ├── 随机打乱位置和层级
            │       └── TileGameLogic.shuffleTiles()
            │
            ├── 播放洗牌动画
            │       └── AnimationManager.playShuffleAnimation()
            │
            ├── 播放洗牌音效
            │       └── AudioSystem.playSound('shuffle')
            │
            ├── 更新所有Tile亮度
            │       └── TileStack.updateAllBrightness()
            │
            └── 减少道具次数
                    └── PropController.decrementShuffle()
```

##### 移除3个道具
```
用户点击移除3个按钮
    │
    └── PropController.useRemoveThree()
            │
            ├── 检查收集槽是否有3个相同
            │       └── CollectionSlotManager.hasThreeMatching()
            │
            ├── 有3个相同
            │       │
            │       ├── 执行消除（同正常消除流程）
            │       │
            │       └── 产生星星
            │
            └── 没有3个相同
                    └── 无效果（按钮无反应）
```

### 2.6 开场动画流程

```
Game.startGameFlow()
    │
    └── playOpeningAnimation()
            │
            ├── 锁定交互
            │       └── TileInteractionController.disable()
            │
            ├── 第1层动画（底层）
            │       │
            │       ├── 获取第1层所有Tile
            │       │       └── TileStack.getTilesAtLayer(1)
            │       │
            │       └── 播放从小变大动画（同时，微小时间偏移）
            │               └── AnimationManager.playLayerAppear(tiles, stagger)
            │
            ├── 等待第1层完成
            │
            ├── 第2层动画
            │       └── AnimationManager.playLayerAppear(layer2Tiles, stagger)
            │
            ├── 等待第2层完成
            │
            ├── 第3层动画（顶层）
            │       └── AnimationManager.playLayerAppear(layer3Tiles, stagger)
            │
            ├── 同时显示引导手指
            │       └── GuideHand.show(targetTile)
            │
            └── 解锁交互
                    └── TileInteractionController.enable()
```

### 2.7 EventBus 事件定义

```typescript
export const EVENT_NAMES = {
  // 游戏状态
  GAME_STATE_CHANGE: 'game-state-change',
  GAME_START: 'game-start',
  GAME_COMPLETE: 'game-complete',
  GAME_FAIL: 'game-fail',
  
  // Tile 相关
  TILE_CLICKED: 'tile-clicked',
  TILE_COLLECTED: 'tile-collected',
  TILE_REMOVED: 'tile-removed',
  TILES_MATCHED: 'tiles-matched',
  TILE_RESTORED: 'tile-restored',
  
  // 收集槽
  SLOT_UPDATED: 'slot-updated',
  SLOT_FULL: 'slot-full',
  
  // 道具
  PROP_USED: 'prop-used',
  PROP_UNDO: 'prop-undo',
  PROP_SHUFFLE: 'prop-shuffle',
  PROP_REMOVE_THREE: 'prop-remove-three',
  
  // 星星
  STAR_COLLECTED: 'star-collected',
  STAR_COUNT_UPDATED: 'star-count-updated',
  
  // 动画
  ANIMATION_START: 'animation-start',
  ANIMATION_COMPLETE: 'animation-complete',
  OPENING_ANIMATION_COMPLETE: 'opening-animation-complete',
  
  // 音效
  PLAY_SOUND: 'play-sound',
  PLAY_MUSIC: 'play-music',
  
  // 屏幕
  ORIENTATION_CHANGE: 'orientation-change',
  RESIZE: 'resize',
  
  // 引导
  GUIDE_SHOW: 'guide-show',
  GUIDE_HIDE: 'guide-hide',
  
  // 场景
  SCENE_READY: 'scene-ready',
  SCENE_CHANGE: 'scene-change'
} as const;
```

---

## 第三部分：实现步骤

### 阶段1：基础框架搭建

1. **复制模板项目**
   - 从 `playable-ad-template` 复制基础结构
   - 保留 EventBus、LayoutManager、AudioSystem 等核心系统

2. **创建类型定义** (`types/GameTypes.ts`)
   - TileType（Tile类型枚举）
   - TileData（Tile数据接口）
   - SlotData（槽位数据接口）
   - GameConfig（游戏配置接口）
   - AnimationConfig（动画配置接口）

3. **创建配置文件** (`config/game-config.ts`)
   - 资源路径配置
   - 布局配置（横屏/竖屏）
   - 动画参数配置
   - 道具次数配置
   - 关卡数据配置

### 阶段2：核心逻辑实现

4. **实现 TileGameLogic** (`logic/TileGameLogic.ts`)
   - 初始化关卡数据
   - Tile位置和层级管理
   - 遮挡关系计算
   - 洗牌算法

5. **实现 CollectionSlotManager** (`logic/CollectionSlotManager.ts`)
   - 槽位状态管理
   - 插入位置计算
   - 匹配检测
   - 撤回记录

6. **实现 TileMatchValidator** (`logic/TileMatchValidator.ts`)
   - 3个相同检测
   - 消除逻辑

7. **实现 GameState** (`logic/GameState.ts`)
   - 星星数量
   - 消除次数
   - 道具剩余次数
   - 游戏状态（进行中/通关/失败）

### 阶段3：组件实现

8. **实现 Tile 组件** (`components/Tile.ts`)
   - 显示Tile图片
   - 亮度控制
   - 点击检测
   - 动画支持

9. **实现 TileStack 组件** (`components/TileStack.ts`)
   - 管理所有Tile
   - 层级渲染
   - 遮挡计算
   - 亮度更新

10. **实现 CollectionSlot 组件** (`components/CollectionSlot.ts`)
    - 显示收集槽UI
    - 管理槽内Tile显示
    - 星星显示

11. **实现 StarBar 组件** (`components/StarBar.ts`)
    - 顶部条显示
    - 星星图标
    - 数字显示和动画

12. **实现 PropButton 组件** (`components/PropButton.ts`)
    - 道具按钮显示
    - 剩余次数显示
    - 按下/松开动画

13. **实现 ShopButton 组件** (`components/ShopButton.ts`)
    - 商城按钮显示
    - 呼吸动画
    - 点击跳转

14. **实现 GuideHand 组件** (`components/GuideHand.ts`)
    - 引导手指动画
    - 指向目标Tile
    - 点击后消失

### 阶段4：控制器实现

15. **实现 TileInteractionController** (`controllers/TileInteractionController.ts`)
    - 处理Tile点击
    - 协调动画和逻辑
    - 交互锁定管理

16. **实现 PropController** (`controllers/PropController.ts`)
    - 道具使用逻辑
    - 次数管理
    - 效果执行

17. **实现 GameFlowController** (`controllers/GameFlowController.ts`)
    - 游戏流程管理
    - 开场动画控制
    - 通关/失败检测
    - 商城跳转

### 阶段5：动画实现

18. **扩展 AnimationManager** (`animations/AnimationManager.ts`)
    - Tile点击动画（变大+上移）
    - Tile飞入动画
    - Tile弹跳动画
    - 消除特效动画
    - 槽位移动动画
    - 星星出现动画
    - 星星飞行动画
    - 开场层级动画
    - 洗牌动画
    - 撤回飞回动画
    - 商城按钮呼吸动画

### 阶段6：场景整合

19. **实现 Preloader 场景**
    - 加载所有资源
    - 验证资源完整性

20. **实现 Game 场景**
    - 初始化所有系统
    - 创建所有组件
    - 建立系统连接
    - 启动游戏流程

### 阶段7：测试和优化

21. **功能测试**
    - Tile点击和收集
    - 匹配消除
    - 道具功能
    - 通关/失败流程
    - 横竖屏切换

22. **性能优化**
    - 动画性能
    - 内存管理
    - 资源加载

---

## 第四部分：关键代码示例

### 4.1 EventBus 使用示例

```typescript
// 发送事件
EventBus.emit(EVENT_NAMES.TILE_CLICKED, { tile, position });

// 监听事件
EventBus.on(EVENT_NAMES.TILE_CLICKED, (data) => {
  this.handleTileClick(data.tile, data.position);
});

// 移除监听
EventBus.off(EVENT_NAMES.TILE_CLICKED, this.handleTileClick, this);
```

### 4.2 Tile 组件示例

```typescript
export class Tile extends Phaser.GameObjects.Container {
  private sprite: Phaser.GameObjects.Image;
  private tileData: TileData;
  private isClickable: boolean = false;
  
  constructor(scene: Scene, data: TileData) {
    super(scene, data.x, data.y);
    this.tileData = data;
    this.createSprite();
    this.setupInteraction();
  }
  
  private createSprite(): void {
    this.sprite = this.scene.add.image(0, 0, this.tileData.imageKey);
    this.add(this.sprite);
  }
  
  private setupInteraction(): void {
    this.setInteractive();
    this.on('pointerdown', this.onPointerDown, this);
  }
  
  private onPointerDown(): void {
    if (!this.isClickable) return;
    EventBus.emit(EVENT_NAMES.TILE_CLICKED, { tile: this });
  }
  
  public setClickable(clickable: boolean): void {
    this.isClickable = clickable;
  }
  
  public setBrightness(brightness: number): void {
    this.sprite.setTint(Phaser.Display.Color.GetColor(
      brightness * 255,
      brightness * 255,
      brightness * 255
    ));
  }
}
```

### 4.3 CollectionSlotManager 示例

```typescript
export class CollectionSlotManager {
  private slots: TileData[] = [];
  private maxSlots: number = 6;
  private history: TileData[] = []; // 用于撤回
  
  public insertTile(tile: TileData): number {
    // 保存到历史记录
    this.history.push({ ...tile, originalPosition: tile.position });
    
    // 找到插入位置（相同类型旁边或末尾）
    const insertIndex = this.findInsertIndex(tile.type);
    
    // 插入Tile
    this.slots.splice(insertIndex, 0, tile);
    
    // 发送事件
    EventBus.emit(EVENT_NAMES.SLOT_UPDATED, { slots: this.slots });
    
    return insertIndex;
  }
  
  private findInsertIndex(type: string): number {
    // 找相同类型的最后一个位置
    for (let i = this.slots.length - 1; i >= 0; i--) {
      if (this.slots[i].type === type) {
        return i + 1;
      }
    }
    // 没有相同类型，放到末尾
    return this.slots.length;
  }
  
  public checkMatch(): TileData[] | null {
    // 检查是否有3个相同
    const typeCount = new Map<string, TileData[]>();
    
    for (const tile of this.slots) {
      const tiles = typeCount.get(tile.type) || [];
      tiles.push(tile);
      typeCount.set(tile.type, tiles);
      
      if (tiles.length === 3) {
        return tiles;
      }
    }
    
    return null;
  }
  
  public isFull(): boolean {
    return this.slots.length >= this.maxSlots;
  }
  
  public undoLast(): TileData | null {
    if (this.history.length === 0) return null;
    
    const lastTile = this.history.pop()!;
    const index = this.slots.findIndex(t => t.id === lastTile.id);
    
    if (index !== -1) {
      this.slots.splice(index, 1);
      EventBus.emit(EVENT_NAMES.SLOT_UPDATED, { slots: this.slots });
    }
    
    return lastTile;
  }
}
```

---

## 第五部分：配置文件结构

```typescript
// config/game-config.ts
export const gameConfig = {
  // 资源路径
  assets: {
    tiles: [
      'assets/images/tiles/tile-1.png',
      'assets/images/tiles/tile-2.png',
      // ...
    ],
    ui: {
      slotFrame: 'assets/images/ui/slot-frame.png',
      slotBg: 'assets/images/ui/slot-bg.png',
      propUndo: 'assets/images/ui/prop-undo.png',
      propShuffle: 'assets/images/ui/prop-shuffle.png',
      propRemove: 'assets/images/ui/prop-remove.png',
      propCount: 'assets/images/ui/prop-count.png',
      shopButton: 'assets/images/ui/shop-button.png',
      topBar: 'assets/images/ui/top-bar.png',
      star: 'assets/images/ui/star.png',
      background: 'assets/images/ui/background.png',
      guideHand: 'assets/images/ui/guide-hand.png',
    },
    effects: {
      matchEffect: 'assets/images/effects/match-effect.png', // 精灵图
    },
    audio: {
      click: 'assets/audio/click.mp3',
      match: 'assets/audio/match.mp3',
      undo: 'assets/audio/undo.mp3',
      shuffle: 'assets/audio/shuffle.mp3',
      starArrive: 'assets/audio/star-arrive.mp3',
      bgm: 'assets/audio/bgm.mp3',
    }
  },
  
  // 字体设置
  fonts: {
    starCount: { family: 'Arial', size: 32, color: '#ffffff' },
    propCount: { family: 'Arial', size: 24, color: '#ffffff' },
  },
  
  // Tile设置
  tile: {
    width: 80,
    height: 80,
  },
  
  // 堆叠区布局
  stack: {
    layers: 3,
    tilesPerLayer: [9, 6, 3], // 底层到顶层
    layerYOffset: 30, // 层间Y偏移
    tileSpacing: 0, // 同层间距
    brightness: [0.5, 0.75, 1.0], // 各层亮度
  },
  
  // 道具设置
  props: {
    undoCount: 3,
    shuffleCount: 2,
    removeThreeCount: 1,
  },
  
  // 游戏流程
  gameplay: {
    matchesToWin: 10, // 消除次数达到后通关
  },
  
  // 动画时长（毫秒）
  animations: {
    tileFlyDuration: 300,
    tileBounce: 200,
    matchEffect: 500,
    slotShift: 200,
    undoFly: 400,
    starAppearInterval: 100,
    starFly: 400,
    numberPop: 200,
    shopButtonBreath: 1500,
    openingLayerDelay: 300,
    openingTileStagger: 50,
  },
  
  // 动画参数
  animationParams: {
    tileClickScale: 1.2,
    tileClickYOffset: -20,
    tileBounceScale: 1.1,
    propButtonScale: 1.15,
    starAppearScale: 1.3,
    starFlyScale: 1.2,
    topStarScale: 1.3,
    numberScale: 1.2,
    shopButtonScaleRange: [0.95, 1.05],
  },
  
  // UI位置（竖屏）
  layout: {
    portrait: {
      topBar: { x: 540, y: 100 },
      tileStack: { x: 540, y: 600 },
      collectionSlot: { x: 540, y: 1200 },
      propButtons: [
        { x: 270, y: 1400 },
        { x: 540, y: 1400 },
        { x: 810, y: 1400 },
      ],
      shopButton: { x: 540, y: 1700 },
    },
    landscape: {
      // 横屏布局（待配置）
    }
  },
  
  // 关卡数据
  levelData: {
    tiles: [
      // 每个Tile的初始数据
      { id: 1, type: 'A', layer: 1, gridX: 0, gridY: 0 },
      { id: 2, type: 'A', layer: 1, gridX: 1, gridY: 0 },
      { id: 3, type: 'A', layer: 1, gridX: 2, gridY: 0 },
      // ...
    ]
  }
};
```

---

## 总结

本文档详细分析了 Sudoku 项目的程序架构和调用链，并基于此设计了 Tile Explore 游戏的完整实现方案。主要包括：

1. **Sudoku 架构分析**：场景流程、系统交互、用户交互调用链
2. **Tile Explore 设计**：文件结构、场景流程、核心系统、交互调用链
3. **实现步骤**：7个阶段，22个具体任务
4. **关键代码示例**：EventBus使用、组件实现、管理器实现
5. **配置文件结构**：统一的游戏配置

按照此计划实现，可以复用 Sudoku 项目的核心架构，同时满足 Tile Explore 的所有游戏需求。
