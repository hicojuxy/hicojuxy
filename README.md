<a href="https://github.com/hicojuxy/hicojuxy/blob/main/notes/product-decisions.md"><img src="./assets/ai-product.png" width="100%" alt="hicojuxy 的 AI 产品经理作品集 · 知识库问答、工作 Agent、本地推理"></a>

<p align="center"><a href="https://hicojuxy.github.io/patchlens/"><b>在线试用</b></a>　·　<a href="https://github.com/hicojuxy/hicojuxy/blob/main/notes/product-decisions.md">产品决策手记</a>　·　<a href="https://hicojuxy.github.io/local-inference-lab/">推理实验</a>　·　<a href="mailto:hicojuxy31@gmail.com">邮件联系</a></p>

我是 **hicojuxy（punpunmaau）**，电子信息背景，求职方向是 **AI 产品经理**。我从自己维护的游戏模组做起，把玩家翻公告、查版本的问题做成了一个能逐句核对的问答工具。后来又做了工作助手和本地模型客户端。

### 01　PatchLens · 一份补丁，旧存档到底能不能用？

同一份公告里，修复卡顿对旧存档生效，调整开局文化却要重新开局。我把版本号、命中句和上下文放在一起。缺少证据时，页面会告诉玩家哪些版本查不到依据。

在 **54 道自建回归题**上，从关键词检索切换到逐项核对的混合检索，14 道资料外问题中错误返回结果的次数从 **8 降到 1**。代价是有答案的 40 题里，首条命中从 **38 降到 36**。这两组题参与过调优，衡量的是检索表现。

[在线提问](https://hicojuxy.github.io/patchlens/)　·　[错例复盘](https://hicojuxy.github.io/patchlens/blog.html)　·　[逐题 SQL 对照](https://github.com/hicojuxy/patchlens/tree/1531c9281972143d13f47eaa72a676235c14c732/eval/review)　·　[源码](https://github.com/hicojuxy/patchlens)

### 02　阿团 Atuan · 笔记里写了两件事，我只想接一件

我把工作 Agent 的「提取建议」和「写入待办」拆开。用户能展开 Git、笔记和项目文档等来源，逐条选择要做的事。重复确认不会多写，原记录已被编辑时会拦下旧操作，批量修改失败会整批回滚。

[免模型演示](https://github.com/hicojuxy/atuan#快速体验)　·　[工具权限与流程图](https://github.com/hicojuxy/atuan/blob/main/docs/design.md)　·　[模拟工单交班](https://github.com/hicojuxy/atuan/tree/430cb946110627cb6fd1ab57df8a22cd264d458a/examples/handover)　·　[自动化测试](https://github.com/hicojuxy/atuan/actions/runs/51623646437)

### 03　胖胖 AI · 第一次等了多久，用户才看见正文？

接入 llama.cpp、Ollama 和 LM Studio 时，我遇到过模型耗完输出额度，窗口却没有正文的情况。于是我把「收到可见正文」设为成功条件，分开记录首段延迟和完整请求耗时。一次 Windows Vulkan 对照中，同一款 2B 模型首次完整请求 **5.79 秒**，预热后三次的中位数是 **0.25 秒**。

[下载桌面预览版](https://github.com/hicojuxy/punpun-ai/releases/latest)　·　[五条推理路径对照](https://github.com/hicojuxy/punpun-ai/blob/main/docs/measurements.md)　·　[原始记录](https://github.com/hicojuxy/punpun-ai/blob/main/docs/runs/vulkan.json)

### 我还做过的验证

- **模型与硬件选型**　用 [40 组文本与 13 组生图配置](https://hicojuxy.github.io/local-inference-lab/)比较等待时间和资源占用。在 [TriArc 双卡实测](https://github.com/hicojuxy/TriArc/tree/main/arclab)里，35B 模型分层后更快，2B 模型则是单卡更快。
- **模型效果评测**　[LoRA 字段抽取实验](https://github.com/hicojuxy/local-inference-lab/tree/main/training)中，微调前后首个数字都对了 30 题，严格匹配却从 0/30 变为 30/30。差别主要出在输出格式和停止位置。
- **业务数据分析**　在医脉通实习期间，用 Power Query 和数据透视表复盘公众号 2024 年的 281.8 万次阅读，分析 63 篇阅读过万的文章。

[个人网站](https://punpunmaau.com/)　·　[游戏、硬件与其他作品](https://github.com/hicojuxy/hicojuxy/blob/main/studio.md)　·　[联系我](mailto:hicojuxy31@gmail.com)
