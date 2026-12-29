# Changelog

## 0.5.2 - 2026-12-30

Fixed the Skills overview on DSH 0.4.x, where workspaces other than the active one showed
`this folder is not a workspace DSH knows`. DSH 0.4 stores each workspace directory in its default
environment record rather than on the Workspace entity, so `workspaceRegistry.list()` no longer had
a `.path` to read and the route's workspace whitelist stayed empty until a session visited a project.

- `knownProjectRoots()` now reads `ctx.workspaces.list.getSnapshot().items` (the same snapshot the
  settings page renders), falls back to `workspaceRegistry.environments.mainDirectory()` /
  `require().resources[0].path`, and still accepts the older `.path` shape on DSH 0.2/0.3.
- Added regression tests for both DSH 0.4 sources; `npm run check` passes (88 pass, 13 skipped) and
  `npm pack --dry-run` ships all 28 files including `docs/`.
- READMEs now list the 0.4.x line and install `#v0.5.2`. `engines.dsh` stays `>=0.2.1-rc.5`.

---

## 0.5.2 中文说明 - 2026-12-30

修复 DSH 0.4.x 上「Skill 总览」中除当前会话所用项目外，其他工作区都显示「这个目录不是 DSH 已打开的工作区」
的问题。DSH 0.4 把工作区目录移到了默认 environment 记录里，Workspace 实体本身不再有 `.path`；插件原先只读
`workspaceRegistry.list()` 上的 `.path`，导致设置接口的工作区白名单一直为空，只有被会话访问过的项目能侥幸通过。

- `knownProjectRoots()` 优先读取 `ctx.workspaces.list.getSnapshot().items`（与设置页同一数据源），
  并兼容 `workspaceRegistry.environments.mainDirectory()` / `require().resources[0].path` 以及
  DSH 0.2/0.3 旧的 `.path` 形态。
- 补了 DSH 0.4 两种数据源的回归测试；`npm run check` 全量通过（88 通过、13 跳过），
  `npm pack --dry-run` 核对 28 个文件（含 `docs/`）齐全。
- 两份 README 补上 0.4.x 兼容说明，安装命令改为 `#v0.5.2`；`engines.dsh` 保持 `>=0.2.1-rc.5`。

---

## 0.5.1 - 2026-12-22

Verified on DSH `0.3.0-rc.4`, the release the current Desktop build ships. The runtime code is
unchanged from 0.5.0: `0.3.0-rc.4` still maps the closed set of source names to ranks and still
rejects a candidate whose `rank` is not a finite number, so the `custom` label and the stamped 250
that 0.5.0 introduced pass its registry unchanged.

- Development dependencies move to `@deepseek-ai/dsh-skill` and
  `@deepseek-ai/dsh-skill-filesystem` `0.3.0-rc.4` (with `@deepseek-ai/cordis` `~4.2.1`), and the
  whole suite runs against them. `engines.dsh` stays `>=0.2.1-rc.5`, which admits both host lines.
- `package-lock.json` is regenerated against `registry.npmjs.org` for the new pins.
- Both READMEs now state the real requirement (`>=0.2.1-rc.5`, 0.2.x and 0.3.x) and install
  `#v0.5.1` instead of `#v0.4.0`.

---

## 0.5.1 中文说明 - 2026-12-22

在 DSH `0.3.0-rc.4`（当前 Desktop 版本自带的发行版）上验证通过。运行时逻辑与 0.5.0 相同：
`0.3.0-rc.4` 仍按闭合的来源名查表得 rank，仍拒绝 `rank` 不是有限数的候选，所以 0.5.0 改用的
`custom` 来源名与盖上的 250 原样通过注册表校验。

- 开发依赖升到 `@deepseek-ai/dsh-skill` / `@deepseek-ai/dsh-skill-filesystem` `0.3.0-rc.4`
  （`@deepseek-ai/cordis` 升到 `~4.2.1`），全量测试在新依赖上重跑通过。`engines.dsh` 仍是
  `>=0.2.1-rc.5`，两条宿主线都接受。
- `package-lock.json` 按新依赖重新生成，解析地址统一为 `registry.npmjs.org`。
- 两份 README 的兼容说明改为真实的 `>=0.2.1-rc.5`（0.2.x 与 0.3.x 都支持），安装命令改用
  `#v0.5.1`，不再指向 `#v0.4.0`。

---

## 0.5.0 - 2026-12-14

Works on DSH 0.3 again. `@deepseek-ai/dsh-skill-filesystem` 0.3.0-rc.1 derives a
candidate's rank from a closed set of source names (`project-dsh`, `project-agents`,
`custom`, `user-dsh`, `user-agents`, `bundled`) instead of reading the root's own rank, so the
old `source: 'project-config'` label mapped to `rank: undefined` and every skill of the provider
was rejected with `skill provider "dsh-skills-symlink" returned skill "..." with an invalid rank`.
DSH 0.2 was unaffected because it used the root's rank directly.

- Configured roots now carry the `custom` source label, one of the six names DSH 0.3 ranks, and
  the provider stamps `PROJECT_SKILL_RANK` (250) on every candidate and definition it returns. The
  precedence table stays exactly as documented on both DSH lines.
- Development dependencies move to `@deepseek-ai/dsh-skill` and `@deepseek-ai/dsh-skill-filesystem`
  `0.3.0-rc.1`, which reproduces the reject before the fix and passes after it; the peer range still
  admits `>=0.2.1-rc.5`. New `test/skill-source-contract.test.mjs` pins the source label to the six
  names DSH 0.3 accepts and the rank to 250.
- A `SKILL.md` that cannot be read (a directory, `EISDIR`) no longer hides the other skills of the
  project: DSH 0.3 skips that entry instead of dropping the whole root, and the audit test now
  asserts the readable skill survives on both lines.

---

## 0.5.0 中文说明 - 2026-12-14

在 DSH 0.3 上恢复可用。`@deepseek-ai/dsh-skill-filesystem` 0.3.0-rc.1 改为按**闭合的来源名**查表得出
rank（`project-dsh`、`project-agents`、`custom`、`user-dsh`、`user-agents`、`bundled`），不再读取根
对象自带的 rank。因此旧的 `source: 'project-config'` 会得到 `rank: undefined`，整个 provider 的技能
被拒：`skill provider "dsh-skills-symlink" returned skill "..." with an invalid rank`。DSH 0.2 直接
用根对象的 rank，所以不受影响。

- 配置出来的根改用 `custom`（DSH 0.3 认的六个名字之一），并且 provider 对自己返回的每个 candidate 与
  definition 都盖上 `PROJECT_SKILL_RANK`（250）。两条 DSH 线上的优先级表都与文档一致。
- 开发依赖升到 `@deepseek-ai/dsh-skill` / `@deepseek-ai/dsh-skill-filesystem` `0.3.0-rc.1`：修复前
  能复现拒绝、修复后通过；peer 范围仍是 `>=0.2.1-rc.5`。新增
  `test/skill-source-contract.test.mjs`，把来源名钉在 DSH 0.3 认可的六个名字上，并锁定 rank 250。
- 不可读的 `SKILL.md`（是目录，报 `EISDIR`）不再连累项目里其他技能：DSH 0.3 只跳过这一条而不是整个
  根；审计测试改为断言可读技能在两条线上都还在。

---

## 0.4.0 - 2026-11-04

First release under the unified name. The repository, the npm package, the plugin id and the
diagnostics log are all `dsh-skills-symlink`.

The `v0.4.0` tag was moved on 2026-11-04 to a commit with the security and robustness fixes
below. An install made from the earlier tag does not update itself: remove the plugin and add it
again.

Security:

- `allowExternalPaths: false` is enforced on real paths. A configured root, a category folder or a
  single skill folder that is a symbolic link pointing outside the project is rejected, and a
  skill's real file is checked again when its body is loaded.
- The settings endpoint moved to `/api/dsh-skills-symlink/config` on the host's own connection, so
  it passes DSH's sign-in and Host/Origin checks. It only serves workspaces DSH knows; POST must be
  same-origin `application/json` of at most 16 KiB; writes refuse a symlinked `.dsh` folder or
  config file.
- A save is validated before anything is written and is written atomically (temporary file, then
  rename). A rejected save leaves the old file untouched.

Robustness:

- Invalid numbers in the plugin row (`configWatchIntervalMs: 0`, `maxDepth: 2.5`, ...) fall back to
  their defaults with a warning instead of stopping DSH from starting.
- In `.dsh/skill-paths.yaml`, plugin options such as `maxDepth` or `ignore` are ignored with a hint,
  and one invalid path only drops that path, instead of emptying the whole project.
- Empty folders watched for new skills no longer use up `maxRoots`.
- Shadowed skills are reported with both paths at every `maxDepth`, and again when the set changes.
- Each root is scanned through a separate single-root scanner; diagnostics are written
  asynchronously; a relative `logFile` is resolved from the profile directory.
- `engines.dsh` and the DSH peer dependencies are `>=0.2.1-rc.5 <0.3.0`; `docs/` is no longer
  packed into the tarball.

Packaging:

- `docs/` ships again, because both READMEs embed its images and a tarball without them renders
  four broken pictures.
- `.gitattributes` pins `eol=lf`. Two tests matched `\n` in fenced blocks and regexes, so a
  Windows checkout with `core.autocrlf` failed them for reasons unrelated to the code.
- `scripts/post-install-check.mjs` reports a root that resolves 0 skills while skill folders sit one
  level deeper, and names the `maxDepth` to raise. That is the failure mode of a too-shallow depth,
  which otherwise shows up as a silently empty category.
- `scripts/post-install-check.mjs` ships with the package. It reports which profile holds the
  plugin, which version the host loaded, and what a project resolves, and exits non-zero when any
  of those disagree. Tests cannot see a stale install or a host that never restarted; this can.
- The DSH range is `>=0.2.1-rc.5` with no upper bound. A closed range makes the host skip the
  plugin silently on the next minor release, which is harder to notice than an error.

The settings card shows what a project actually resolves:

- Read a project and the card lists every root this project scanned, in expansion order, with the
  skill names under each one. The roots are what `maxDepth` produced, not the lines in the yaml.
- Watch-only directories are listed apart from the roots that contribute skills.
- Errors are shown by error code in the card's language.

If you installed an earlier build, these identifiers moved:

- Plugin id is `dsh-skills-symlink` (was `project-skill-paths`). Update the `- id:` row in a
  profile's `cordis.patch.yml`, or the plugin falls back to `maxDepth: 1` and
  `allowExternalPaths: false`.
- Package name is `dsh-skills-symlink`; `dsh plugin remove` takes the new name.
- Settings namespace is `dsh-skills-symlink`, so settings saved under the old name are not read.
- Diagnostics log is `dsh-skills-symlink.log`, with lines prefixed `dsh-skills-symlink:`.

---

## 0.4.0 中文说明 - 2026-11-04

统一改名后的首个版本。仓库名、npm 包名、插件 id 与诊断日志名统一为 `dsh-skills-symlink`。

`v0.4.0` 这个 tag 在 2026-11-04 被移动到包含下列安全与健壮性修复的提交上。从更早的 tag 装过的实例不会
自动更新：先把插件移除，再重新添加。

安全：

- `allowExternalPaths: false` 按真实路径判定。配置出来的根、分类目录或单个技能目录只要是指向项目外的符号
  链接就拒绝；加载技能正文时还会再查一次该技能文件的真实路径。
- 设置接口迁到宿主自有连接上的 `/api/dsh-skills-symlink/config`，因此能过 DSH 的登录校验与 Host/Origin
  校验。它只服务 DSH 已知的工作区；POST 必须同源、`application/json`、不超过 16 KiB；写入时若 `.dsh`
  目录或配置文件本身是符号链接则拒绝。
- 保存前先校验，写入是原子的（先写临时文件再改名）。被拒绝的保存不会动原文件。

健壮性：

- 插件行里的非法数字（`configWatchIntervalMs: 0`、`maxDepth: 2.5` 等）回退到默认值并写警告，而不是让
  DSH 起不来。
- `.dsh/skill-paths.yaml` 里写了 `maxDepth`、`ignore` 这类插件选项会被忽略并给出提示；单条非法路径只丢
  这一条，不会清空整个项目。
- 为等新技能而监视的空目录不再占用 `maxRoots`。
- 被遮蔽的技能在任何 `maxDepth` 下都带上两边路径报一次，组合发生变化时再报一次。
- 每个根都通过独立的单根扫描器扫描；诊断异步写入；相对路径的 `logFile` 按 profile 目录解析。
- `engines.dsh` 与 DSH 的 peer 依赖为 `>=0.2.1-rc.5 <0.3.0`；`docs/` 不再打进 tarball。

打包：

- `docs/` 恢复随包发布：两份 README 都内嵌它的图，缺了就是四张破图。
- `.gitattributes` 钉住 `eol=lf`。有两个测试在代码围栏与正则里匹配 `\n`，所以开了 `core.autocrlf` 的
  Windows 检出会因为这些与代码无关的原因失败。
- `scripts/post-install-check.mjs` 会报出「根解析到 0 个技能、但技能目录其实在下一层」，并告诉你
  `maxDepth` 该调到几。这正是深度给浅时的失败形态，否则表现为分类目录静默为空。
- `scripts/post-install-check.mjs` 随包发布。它报告插件装在哪个 profile、宿主实际加载了哪个版本、某个
  项目解析出什么，任一项不一致就以非零码退出。测试看不见「装了旧版没更新」或「宿主从没重启」，它能。
- DSH 范围是 `>=0.2.1-rc.5`，不设上界。闭合范围会让宿主在下一个小版本上静默跳过整个插件，比直接报错
  更难发现。

设置卡片显示项目实际解析出的内容：

- 读一个项目，卡片按展开顺序列出它扫过的每个根，以及每个根下面的技能名。列的是 `maxDepth` 产生的
  结果，不是 yaml 里那几行。
- 只为监视而存在的目录，与真正贡献技能的根分开列出。
- 错误按错误码、用卡片当前语言显示。

从更早的构建装过的，以下标识都变了：

- 插件 id 是 `dsh-skills-symlink`（原 `project-skill-paths`）。要改 profile 的 `cordis.patch.yml` 里那
  一行 `- id:`，否则插件会退到 `maxDepth: 1` 与 `allowExternalPaths: false`。
- 包名是 `dsh-skills-symlink`；`dsh plugin remove` 要用新名字。
- 设置命名空间是 `dsh-skills-symlink`，旧名字下保存的设置不会被读取。
- 诊断日志是 `dsh-skills-symlink.log`，行首前缀 `dsh-skills-symlink:`。
