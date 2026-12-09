# daily-news-feeds

海外新闻素材静态 feed。RSSHub 抓原站 → GitHub Actions 每小时合并 → GitHub Pages 托管静态 XML。

产出给每日新闻简报任务消费，不直接面向阅读。

## 产出

| 文件 | 内容 |
|---|---|
| `feeds/all.xml` | 全部源合并，按发布时间倒序 |
| `feeds/tech.xml` | 科技类 |
| `feeds/wire.xml` | 通讯社类 |
| `feeds/world.xml` | 国际类 |
| `feeds/status.json` | 每个源当日成功/失败、条数、错误原因 |

## 源清单

7 个源，全部有 RSSHub 主仓原生路由。Reuters 默认关闭，需 token。

| 源 | 路由 | 状态 |
|---|---|---|
| Reuters | `/reuters/my-news` | 需 `REUTERS_AUTH_TOKEN` |
| AP News | `/apnews/topics/ap-top-news` | 开启 |
| TechCrunch | `/techcrunch/news` | 开启 |
| The Verge | `/theverge` | 开启 |
| WIRED | `/wired/tag/artificial-intelligence` | 开启 |
| Al Jazeera | `/aljazeera/news` | 开启 |
| Hacker News | `/hackernews/top` | 开启 |

## 设置

1. 仓库 Settings → Pages → Source 选 "GitHub Actions"
2. （可选）Settings → Secrets → Actions 添加 `REUTERS_AUTH_TOKEN`，即 Reuters 登录态里的 `rt_token`；不加则 Reuters 自动跳过
3. Actions 页面手动跑一次 "Generate & Deploy RSS Feeds" 验证

跑通后 feed 地址：`https://langhua866.github.io/daily-news-feeds/feeds/all.xml`

## 本地测试

```bash
docker compose up -d   # 本机起 RSSHub :1200
RSSHUB_URL=http://localhost:1200 node src/index.js
```
