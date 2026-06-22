<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/DietrichGebert/ponytail/main/assets/logo-dark.png">
    <img src="https://raw.githubusercontent.com/DietrichGebert/ponytail/main/assets/logo.png" width="220" alt="Ponytail, 那个懒惰的高级工程师">
  </picture>
</p>

<h1 align="center">Ponytail</h1>

<p align="center">
  <em>他什么都不说。他只写一行。它能跑。</em>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/DietrichGebert/ponytail?style=flat-square&color=111111&label=stars" alt="Stars">
  <img src="https://img.shields.io/github/v/release/DietrichGebert/ponytail?style=flat-square&color=111111&label=release" alt="Release">
  <img src="https://img.shields.io/badge/works%20with-14%20agents-111111?style=flat-square" alt="适配 14 种 agent">
  <img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT 许可">
</p>

<p align="center">
  <strong>代码量减少约 54%（最高 94%） &middot; 成本降低约 20% &middot; 速度提升约 27% &middot; 100% 安全</strong><br>
  <sub>基于 Claude Code 在真实开源仓库（FastAPI + React）上的实际会话测量，对照组为同一 agent 不挂载该 skill。~54% 是 12 个特性任务（Haiku 4.5，n=4）的均值；在 agent 过度构建的场景（如日期选择器）可达到 94%；在代码本身已经极简的任务上几乎为零。ponytail 保留了所有安全护栏，而一个赤裸的"写一行流"提示则会丢掉一个。（早期单轮基准把 80-94% 作为单一数字报出；相对于公平的 agentic 基线，那其实是单任务的天花板，而非均值。） <a href="https://github.com/DietrichGebert/ponytail/blob/main/benchmarks/results/2026-06-18-agentic.md">完整报告</a> &middot; <a href="https://github.com/DietrichGebert/ponytail/tree/main/benchmarks">复现方法</a>。</sub>
</p>

<p align="center">
  <sub><a href="https://github.com/DietrichGebert/ponytail/blob/main/README.es.md">Español</a></sub>
</p>

---

你认识他。长马尾，椭圆眼镜。在公司待的时间比版本控制系统还久。你给他看五十行代码；他看一眼，什么都不说，删到只剩一行。

Ponytail 把他请进了你的 AI agent。

## 用前 / 用后

你让 agent 写一个日期选择器。它装了 flatpickr，写了个包装组件，加了样式表，还要跟你讨论一下时区。

用 ponytail：

```html
<!-- ponytail: 浏览器自带一个 -->
<input type="date">
```

更多"幸存者"见 [examples/](https://github.com/DietrichGebert/ponytail/tree/main/examples)。

## 数据

最诚实的衡量是让一个真实的 agent 做真实的工作：一个无头的 Claude Code 会话，去改 [tiangolo 的 full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)（一个真实的 FastAPI + React 仓库），按它留下的 `git diff` 评分。十二个特性 ticket，同一个 agent 分别在挂载 skill 和不挂载的情况下各跑一遍，n=4，Haiku 4.5。

<p align="center">
  <img src="https://raw.githubusercontent.com/DietrichGebert/ponytail/main/assets/benchmark-agentic.svg" width="860" alt="每条分支相对于无 skill 基线的百分比，覆盖 LOC、tokens、cost 和 time（Haiku 4.5）。ponytail 在每个指标上都是最低（LOC 46%、tokens 78%、cost 80%、time 73%）；caveman 在 tokens、cost 和 time 上超过 100%；yagni-oneliner LOC 67%。安全方面，独立的对抗测试：baseline、caveman 和 ponytail 为 100%，yagni-oneliner 为 95%。">
</p>

| vs 无 skill 基线 | LOC | tokens | cost | time | safe |
|---|--:|--:|--:|--:|--:|
| **ponytail** | **-54%** | **-22%** | **-20%** | **-27%** | **100%** |
| caveman（精简措辞对照组） | -20% | +7% | +3% | +2% | 100% |
| "YAGNI + 一行流"提示 | -33% | -14% | -21% | -30% | 95% |

ponytail 是唯一在所有指标上都下降的那一臂，也是唯一同时保持满分安全性的那一臂。降幅最大处正是真正存在过度构建陷阱的地方（日期选择器从 404 行降到 23 行，拾色器从 287 行降到 23 行，因为它直接用原生 `<input>` 而非组件）；在代码本身已经极简的地方降幅则接近零。完整方法、每个任务的明细表与局限性：[benchmarks/results/2026-06-18-agentic.md](https://github.com/DietrichGebert/ponytail/blob/main/benchmarks/results/2026-06-18-agentic.md)。

<details>
<summary><strong>较早的单轮数据（隔离生成）</strong></summary>

五个日常任务，三种模型，三条分支（无 skill、[caveman](https://github.com/JuliusBrussee/caveman)、ponytail），每组十次取中位数。一个提示，一个回答，按答案的行数计：

<p align="center">
  <img src="https://raw.githubusercontent.com/DietrichGebert/ponytail/main/assets/benchmark-3model.svg" width="860" alt="每条分支在 Haiku、Sonnet 和 Opus 上的代码行数中位数">
</p>

这个实验得出了 **80-94% 的代码量减少**。[#126](https://github.com/DietrichGebert/ponytail/issues/126) 合理地指出：裸模型的基线会用大量铺陈和选项把回答撑大，所以那个差距有一部分是"对话基线"造成的伪影。上面的 agentic 数据才是修正后、经得起质疑的版本。用 `npx promptfoo eval -c benchmarks/promptfooconfig.yaml` 复现单轮实验。

</details>

**规则从来不是"越少 token 越好"。** 规则是：只写任务真正需要的代码，绝不砍掉校验、错误处理、安全性和无障碍。让代码变小的原因是"够用"，而不是"打高尔夫球"。成本与延迟的下降只是那些循着阶梯走的模型顺带的副产物；一个把思考 token 花在反复掂量阶梯横档的精简推理模型，结果可能反过来（在 GPT-5.5 上就确实如此）。

## 工作原理

动手写代码之前，agent 停在第一档能撑住的地方：

```
1. 这东西真的需要存在吗？ → 不需要：跳过（YAGNI）
2. 标准库能做？           → 用它
3. 平台原生功能能做？     → 用它
4. 已安装的依赖能做？     → 用它
5. 一行能搞定？           → 一行
6. 都不行：再写最小可用的实现
```

懒，但不是疏忽：信任边界的校验、丢数据的处理、安全、无障碍，这些永远不在砍掉之列。

## 安装

ponytail 让你付出的最大努力也就这样：

Claude Code 和 Codex 的插件会跑两个极小的 Node.js 生命周期钩子，所以 `node` 需要在你的 PATH 上（Nix/nvm 用户注意：必须在非交互式 shell 的 PATH 里）。如果没有，skills 仍能工作，常驻激活只是保持静默，而不是每个 prompt 都报错。

### Claude Code

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

桌面端应用没有 `/plugin` 命令，改从界面里装：Customize，个人插件旁的 +，Create plugin and add marketplace，Add from repository，再输入仓库地址（感谢 @NiklasDHahn，#98）。

### Codex

```bash
codex plugin marketplace add DietrichGebert/ponytail
codex
```

打开 `/plugins`，选中 Ponytail marketplace，安装 Ponytail。然后
打开 `/hooks`，审阅并信任它的两个生命周期钩子，再开一个新会话。

这套安装同样适用于 Codex 桌面应用：装完重启应用就会加载插件。

### GitHub Copilot CLI

```bash
copilot plugin marketplace add DietrichGebert/ponytail
copilot plugin install ponytail@ponytail
```

在交互式 Copilot CLI 会话中，用斜杠等价命令：

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Copilot CLI 按插件名对命令做命名空间隔离。例如：

```text
/ponytail:ponytail ultra
/ponytail:ponytail-review
```

### Pi agent harness

```
pi install git:github.com/DietrichGebert/ponytail
```

### OpenCode

从本仓库的一份 checkout 启动 OpenCode（插件会复用其 `hooks/` 和 `skills/`），并在 `opencode.json` 中添加：

```json
{ "plugin": ["./.opencode/plugins/ponytail.mjs"] }
```

它会在每一轮把规则集按当前等级注入；并加上 `/ponytail` 命令（见 [Commands](#commands)）。OpenCode 也会自动加载本仓库的 `AGENTS.md`，所以即使不挂插件，规则也照样生效。插件负责添加 `lite/full/ultra/off` 这几档。

`./` 路径相对于你的项目 `opencode.json` 解析；如果要在多个项目间共用一份 checkout，把路径指向该 `.mjs` 的绝对路径即可（它会根据自身文件位置找到对应的 `hooks/` 和 `skills/`）。

插件路径让规则集在任何地方都加载，但 `/ponytail` 命令是 `.opencode/command/` 下的独立文件，OpenCode 只会从你的项目或全局命令目录发现。要在这份 checkout 之外使用它们，一次性软链即可：`ln -sf /absolute/path/to/ponytail/.opencode/command/* ~/.config/opencode/command/`。

### Gemini CLI

```bash
gemini extensions install https://github.com/DietrichGebert/ponytail
```

它会在每个会话中把规则集作为常驻上下文加载，并注册 `/ponytail` 命令；`skills/` 也会一并交付，在任务需要时被激活。
Gemini 适配器有意不在根目录放 `hooks/hooks.json`：Gemni 会自动加载那条路径，而 Ponytail 的生命周期钩子用的是 Claude/Codex 的事件名。

### Antigravity CLI

Google 正在把 Gemini CLI 重命名为 Antigravity CLI（`agy` 可执行文件）；同一个扩展也可以装在那里：

```bash
agy plugin install https://github.com/DietrichGebert/ponytail
```

它会复用本仓库的 `gemini-extension.json`。有一处差异：Antigravity 会把 `/ponytail` 命令转成 skills，所以你要把命令以消息形式敲进对话（例如把 `/ponytail-review` 当作一条消息），而不是从斜杠菜单里挑。在迁移完成（约 2026 年 6 月 18 日）之前，`gemini extensions install` 也能用。要想作为常驻规则运行，把规则集丢进 `.agents/rules/` 即可。

### CodeWhale

从项目根目录读取 `AGENTS.md`，零配置。把 [`AGENTS.md`](https://github.com/DietrichGebert/ponytail/blob/main/AGENTS.md) 拷到你的项目里，或者从本仓库的 checkout 直接运行 `codewhale`。就这样。

### OpenClaw

```bash
clawhub install ponytail
```

从 ClawHub 把 ponytail 装成 OpenClaw skill；review、audit、debt、gain、help 这几个 skill 同理安装（`clawhub install ponytail-review`，依此类推）。OpenClaw 会在编码任务上启用它，同时也作为 `/ponytail` 命令暴露出来。不走 ClawHub 的话，把 [`.openclaw/skills/ponytail`](https://github.com/DietrichGebert/ponytail/tree/main/.openclaw/skills) 拷到 `~/.openclaw/skills/`。

就这样。他会感到欣慰。但他不会说。

它在每个会话中常驻启用，并附带一小撮命令（见 [Commands](#commands)）。`/ponytail ultra` 留给你和代码库"私人恩怨"很深的场景。启动和切换模式的提示文本会显示当前模式。

用 `PONYTAIL_DEFAULT_MODE` 环境变量（`lite`/`full`/`ultra`/`off`），或在 `~/.config/ponytail/config.json`（Windows 上为 `%APPDATA%\ponytail\config.json`）里写一个 `defaultMode` 字段，就能为每个新会话设定默认等级。默认为 `full`。

Cursor、Windsurf、Cline、GitHub Copilot（编辑器）、Aider、Kiro、Zed、CodeWhale：从本仓库拷贝对应的规则文件（[`.cursor/rules/`](https://github.com/DietrichGebert/ponytail/tree/main/.cursor/rules)、[`.windsurf/rules/`](https://github.com/DietrichGebert/ponytail/tree/main/.windsurf/rules)、[`.clinerules/`](https://github.com/DietrichGebert/ponytail/tree/main/.clinerules)、[`.github/copilot-instructions.md`](https://github.com/DietrichGebert/ponytail/blob/main/.github/copilot-instructions.md)、[`AGENTS.md`](https://github.com/DietrichGebert/ponytail/blob/main/AGENTS.md)、[`.kiro/steering/`](https://github.com/DietrichGebert/ponytail/tree/main/.kiro/steering)）。

Kiro：把 `.kiro/steering/ponytail.md` 拷到 `~/.kiro/steering/`（全局）或项目的 `.kiro/steering/`。

GitHub Copilot CLI 回退（仅指令模式）：它在项目里读 `AGENTS.md` 和 `.github/copilot-instructions.md`，或者把规则拷进 `~/.copilot/copilot-instructions.md`，让 ponytail 在所有项目里生效。这条路径保留常驻指引，但不提供插件模式开关和钩子。

装了 Codex 扩展的 VS Code 会读 `AGENTS.md`，本仓库已自带，所以在仓库根目录即可使用，无需任何配置（`~/.codex/AGENTS.md` 可让 Codex 全局生效）。

哪些文件对应哪些 agent：[Agent portability](https://github.com/DietrichGebert/ponytail/blob/main/docs/agent-portability.md)。

## Commands

| Command | What it does |
|---------|--------------|
| `/ponytail [lite \| full \| ultra \| off]` | 设置强度，或关掉。不带参数则报告当前等级。 |
| `/ponytail-review` | 审查当前 diff 中的过度构建，返还一份待删清单。 |
| `/ponytail-audit` | 审计整个仓库的过度构建，不只是 diff。 |
| `/ponytail-debt` | 把之前 deferred 的 `ponytail:` 捷径收进账本，让"稍后"不会变成"永不"。 |
| `/ponytail-gain` | 展示来自基准的实测影响榜（更少代码、更低成本、更高速度）。 |
| `/ponytail-help` | 上面这些命令的速查。 |

命令需要支持 skill 的宿主（Claude Code、Codex、OpenCode、Gemini、pi）。在 Codex 中它们就是 skills，用 `@` 调用（`@ponytail-review`）。仅指令适配器（Cursor、Windsurf、Cline、Copilot、Kiro、Antigravity）只加载常驻规则集，不含命令。

## Development

修改精简后的规则文本时，请保持各 agent 副本一致：

```bash
node scripts/check-rule-copies.js
npm test
```

OpenClaw 的 skill 包（`.openclaw/skills/`）由 `skills/` 生成；改完某个 skill 后重新跑 `node scripts/build-openclaw-skills.js`，如果不更新，测试套件会失败。

正确性基准会为 email 和 CSV 检查派生 Python；先尝试 `python3`，再尝试 `python`。CSV 检查需要本地装 `pandas`。

## FAQ

**需要配置文件吗？**
不需要。可以放一个可选的 `~/.config/ponytail/config.json`，或设 `PONYTAIL_DEFAULT_MODE` 环境变量来设定默认等级，但都不是必填的。

**我真就要那个 120 行的缓存类呢？**
不需要。你非要的话，他也会写。慢慢地。准确地。一边看着你。

**它能扩展吗？**
你没写出来的代码可以无限扩展。零 bug、零 CVE、100% uptime，亘古不变。

**为什么叫 "ponytail"？**
你懂的。

## License

[MIT](https://github.com/DietrichGebert/ponytail/blob/main/LICENSE). 最简短又能用的许可。