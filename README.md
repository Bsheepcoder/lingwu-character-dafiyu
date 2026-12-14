# 灵坞官方角色包 · 大肥鱼

灵坞（Lingwu）内置角色「大肥鱼」的独立角色包仓库，按
[`homeport-pack/2`](https://github.com/Bsheepcoder/lingwu/blob/main/docs/spec/homeport-pack-2.md)
规范组织，支持原地更新与远程更新。

| 项 | 值 |
|---|---|
| id | `dafiyu` |
| 当前版本 | `1.1.0` |
| 清单 | `states.json`（`homeport-pack/2`） |
| 许可 | CC BY-NC 4.0（禁止商用，须署名） |

## 目录结构

```
states.json        homeport-pack/2 清单（id / version / update.url / states）
idle/              待机动作
resting/           休息动作
working/          工作动作（放大镜）
feedback/          反馈动作（跳跳举手）
portrait.png       面板头像
three-view.png     三视图母图
LICENSE-ZH.txt     中文授权说明
LICENSE-EN.txt     英文授权说明
scripts/           发布辅助脚本
.github/workflows/ tag 触发的 Release 工作流
```

## 安装

从 [Releases](https://github.com/Bsheepcoder/lingwu-character-dafiyu/releases/latest) 下载
`dafiyu-<version>.petpkg`，在灵坞面板 → 角色库 → 导入角色包 选择该文件即可。

也可以用灵坞自带的校验器检查（在灵坞主仓库里运行）：

```bash
npm run pack:validate -- dafiyu-1.1.0.petpkg --strict
```

## 远程更新

仓库 `main` 根目录同时提交 `dafiyu.update.json` 与对应 `.petpkg`：内置角色从 raw 读取更新清单；`.petpkg` 固定到 jsDelivr 的某个提交地址下载（GitHub raw 对 4MB+ 文件不稳定）。

`states.json` 的 `update.url` 指向：

```
https://raw.githubusercontent.com/Bsheepcoder/lingwu-character-dafiyu/main/dafiyu.update.latest.json
```

更新清单格式为 `homeport-update/1`。发布约定：

- tag：`pack-dafiyu-v<version>`，必须与 `states.json` 的 `version` 一致；
- 资产：`dafiyu-<version>.petpkg`（角色包本体）与 `dafiyu.update.json`（更新清单）。

推送 tag 后由 [`.github/workflows/release.yml`](.github/workflows/release.yml)
校验版本、打包并发布 Release。手动构建可运行：

```bash
mkdir -p dist
zip -r -X -q dist/dafiyu-1.1.0.petpkg states.json LICENSE-ZH.txt LICENSE-EN.txt \
  portrait.png three-view.png idle resting working feedback
node scripts/make-update-manifest.mjs 1.1.0 pack-dafiyu-v1.1.0 "放大镜移入工作动作"
```

## 许可

本仓库只包含大肥鱼角色素材，不包含灵坞源代码。素材采用
**CC BY-NC 4.0**（知识共享 署名-非商业性使用 4.0 国际），详见
[LICENSE-ZH.txt](LICENSE-ZH.txt) 与 [LICENSE-EN.txt](LICENSE-EN.txt)。

- 署名：**大肥鱼 © 2026 蒙古绵羊**
- 禁止商业使用
- 不得移除或篡改署名与许可声明
