# ParticleFX

## Philosophy

ParticleFX は、モバイル環境での運用を想定した軽量性と導入しやすさを重視した Canvas パーティクルライブラリです。
Canvas 領域内で独立したパーティクルシステムを構築し、Particle クラスの追加によって演出を拡張できます。

案件ごとの演出要件に合わせて変更作業がしやすいよう、描画処理は Particle に内包し、
共通の物理演算は Behavior 関数として提供することで、実装コストを削減します。
これにより、案件ごとのカスタマイズは Particles の編集のみで実装できるよう設計しています。

案件ごとのコアエンジンの改修は基本想定していません。
コア部分はシンプルな構成を維持し、学習コスト・保守コストを抑えながら運用できることを目指しています。

本ライブラリは以下を重視します。

- Core を極力シンプルに保つ
- 編集部分を限定することで学習・導入コストを下げる
- 描画処理を Particle に集約し、共通の物理演算を Behavior として再利用できるようにする
- 案件ごとの拡張性
- モバイル環境での利用を想定して軽量化を目指す
- 過度な抽象化を避ける

---

## Non Goals

ParticleFX は以下を目的としません。

- Three.js への拡張性
- 3D 表現への拡張性
- 高度、複雑な物理演算
- 粒子同士の当たり判定
- 複雑なシーン管理
- 将来的な WebGL 対応を前提とした過度な抽象化

---

## Features

- Particle クラスの継承による演出追加
- 描画処理を Particle に内包し、実装箇所を集約
- Behavior 関数による共通物理演算の再利用
- Object Pool によるオブジェクト再利用
- DeltaTime による FPS 非依存の更新
- 画面外のオブジェクトを Culling することによる軽量化
- モバイル環境を考慮した軽量設計
- ES Modules によるモジュール管理
- モバイル環境での利用を想定し、数十〜数百粒子規模の演出を主な対象とする

---

## Architecture

ParticleFXでは Particle を演出の中心とします。

案件ごとのカスタマイズは主に Particle クラスで行い、
共通利用可能な挙動は Behavior 関数として切り出します。

Core Engine は基本的に改修せず、Particle と Behavior の組み合わせによる拡張を推奨します。

ParticleFX
├─ Engine
│   ├─ ParticleEngine
│   ├─ ParticlePool
│   └─ ParticleEmitter
│
├─ Particles
│   ├─ Particle
│   ├─ Fallen
│   ├─ Burst
│   └─ ...
│
└─ Behaviors
    ├─ gravity
    ├─ wind
    └─ ...

---

## Setup

```html
<div id=""><canvas id="canvasRoot"></canvas></div>
```

```js
<script type="module" src="js/ParticleFX/index.js"></script>
```

canvasRoot は親要素と同じサイズでレンダリングされます。

描画領域を必要最小限にすることで、
Canvas の描画負荷を軽減できます。

そのため、canvasRoot は対象 DOM の演出範囲内に配置することを推奨します。

また、本ライブラリは ES Modules を利用しています。

ローカルで確認する場合は Live Server プラグインなどの
ローカルサーバー環境で動作確認してください。

---

## Basic Usage

ParticleEmitter を作成し、
ParticleEngine に登録することで利用できます。

```js
const emitter = new ParticleEmitter(
    Fallen,
    5
);

const engine = new ParticleEngine(
    canvas,
    [emitter]
);
```

---

## Performance Notes

- 開発環境では数千粒子規模の描画を確認しています。実際のパフォーマンスは利用端末・画像サイズ・描画領域に依存します。
- canvasRoot は演出範囲に合わせて配置してください。描画領域が大きくなるほど描画コストが増加します。
- 画像のParticle は Canvas2D描画のParticle と比較して描画コストが高くなります。

---

## Future Plans

処理の破棄、停止、再開のAPIを用意
- destroy()
- pause()
- resume()
