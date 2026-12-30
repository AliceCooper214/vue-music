# QQ 音乐网页版业务方法索引

2026-12-31 核对 [官网](https://y.qq.com/) 和 [构建清单](https://y.qq.com/ryqq/js/runtime~Page.9037f3078e2966d71a3c.js?max_age=2592000) 中的 26 个具名分包。下表按同一对象中的静态 module 和 method 组合去重，共 84 组。点击来源可查看当时的脚本，版本更新后链接可能失效。

前五行与 [项目路由](./plugins/router.js) 的模块、方法完全一致。用途为按名称和页面推断的简述。仅热搜和搜索已在项目实测，其余仅核对代码，未调用写入或交易方法。表内不含动态拼接、凭据、播放地址和鉴权相关方法，也不代表平台开放授权范围。

## 网站脚本中的方法

| 用途 | method | module | 项目路由 | 来源分包 |
|---|---|---|---|---|
| 热搜词 | `GetHotkeyForQQMusicMobile` | `music.musicsearch.HotkeyService` | `/api/getHotKeys` | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 单曲及综合搜索 | `DoSearchForQQMusicDesktop` | `music.search.SearchCgiService` | `/api/search` | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌手歌曲 | `GetSingerSongList` | `musichall.song_list_server` | `/api/getSingerDetail` | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 排行榜目录 | `GetAll` | `musicToplist.ToplistInfoServer` | `/api/getTopList` | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000)、[index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 榜单详情 | `GetDetail` | `musicToplist.ToplistInfoServer` | `/api/getTopDetail` | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 下单 | `PlaceOrder` | `ark.tradecgi.TradeCgi` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 快捷支付 | `RequestExpressPayment` | `ark.tradecgi.TradePaymentCgi` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 关注操作 | `cgi_concern_user_v2` | `Concern.ConcernSystemServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000)、[singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 关注数量 | `cgi_qry_concern_num` | `Concern.ConcernSystemServer` | — | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 关注状态 | `cgi_qry_concern_status` | `Concern.ConcernSystemServer` | — | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 评论消息 | `GetMessage` | `GlobalComment.GlobalCommentMessageReadServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 更新热评 | `UpdateHotComment` | `GlobalComment.GlobalCommentWriteServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 身份信息 | `get_identity` | `magzine.MagzineUtilityServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 商城专辑详情 | `QueryAlbumDetail` | `mall.MusicMallSvr` | — | [albumDetail](https://y.qq.com/ryqq/js/albumDetail.chunk.2b2d54225a63f44a5a2d.js?max_age=2592000)、[album_mall](https://y.qq.com/ryqq/js/album_mall.chunk.032a3bb8a64266407561.js?max_age=2592000) |
| 消息 | `GetMessage` | `MessageCenter.MessageCenterServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 认证信息 | `QueryCertInfo` | `mlive.safe.MLiveGreenHealthSvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 已关注歌手 | `GetFollowSingerList` | `music.concern.RelationList` | — | [singer_list](https://y.qq.com/ryqq/js/singer_list.chunk.da93a9bb3ade65e025e9.js?max_age=2592000) |
| 上传图片 | `PutImage` | `music.filesys.FileSystem` | — | [playlist_edit](https://y.qq.com/ryqq/js/playlist_edit.chunk.b9cb430fb0627ce97d69.js?max_age=2592000) |
| 评论背景卡 | `GetCmBgCard` | `music.globalComment.CommentAsset` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 热评 | `GetHotCommentList` | `music.globalComment.CommentRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 最新评论 | `GetNewCommentList` | `music.globalComment.CommentRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 评论回复 | `GetReplyCommentList` | `music.globalComment.CommentRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 删除评论 | `DelComment` | `music.globalComment.CommentWriteServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 发表评论 | `AddComment` | `music.globalComment.CommentWriteServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 评论数 | `GetCommentCount` | `music.globalComment.GlobalCommentRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000)、[mv](https://y.qq.com/ryqq/js/mv.chunk.df1287f8e04b914694d1.js?max_age=2592000) |
| 会员图标 | `GetVipIconUiV2` | `music.lvz.VipIconUiShowSvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 相关歌单 | `get_related_gedan` | `music.mb_gedan_recommend_svr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 黑胶信息 | `GetVinyl` | `music.mdvcgi.ProductResourceCgi` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 专辑收藏状态 | `IsAlbumFan` | `music.musicasset.AlbumFavRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 收藏或取消收藏MV | `AddDelFavMV` | `music.musicasset.MVFavWrite` | — | [mv](https://y.qq.com/ryqq/js/mv.chunk.df1287f8e04b914694d1.js?max_age=2592000) |
| 用户歌单 | `GetPlaylistByUin` | `music.musicasset.PlaylistBaseRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 新建歌单 | `AddPlaylist` | `music.musicasset.PlaylistBaseWrite` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 编辑歌单 | `EditPlaylist` | `music.musicasset.PlaylistBaseWrite` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 删除歌单 | `DelPlaylist` | `music.musicasset.PlaylistBaseWrite` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌单收藏状态 | `IsPlaylistFan` | `music.musicasset.PlaylistFavRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌单标签 | `getPlaylistTag` | `music.musicasset.PlaylistTag` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌曲收藏状态 | `IsSongFanByMid` | `music.musicasset.SongFavRead` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 首页焦点图 | `GetFocus` | `music.musicHall.MusicHallPlatformSvr` | — | [index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 专辑详情 | `GetAlbumDetail` | `music.musichallAlbum.AlbumInfoServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000)、[albumDetail](https://y.qq.com/ryqq/js/albumDetail.chunk.2b2d54225a63f44a5a2d.js?max_age=2592000) |
| 专辑播放量 | `AlbumListenNum` | `music.musichallAlbum.AlbumListenInfo` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌手专辑 | `GetAlbumList` | `music.musichallAlbum.AlbumListServer` | — | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 专辑曲目 | `GetAlbumSongList` | `music.musichallAlbum.AlbumSongList` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000)、[albumDetail](https://y.qq.com/ryqq/js/albumDetail.chunk.2b2d54225a63f44a5a2d.js?max_age=2592000) |
| 其他专辑 | `OtherAlbumList` | `music.musichallAlbum.OtherAlbumList` | — | [albumDetail](https://y.qq.com/ryqq/js/albumDetail.chunk.2b2d54225a63f44a5a2d.js?max_age=2592000) |
| 歌手详情 | `GetSingerDetail` | `music.musichallSinger.SingerInfoInter` | — | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 歌手索引 | `GetSingerListIndex` | `music.musichallSinger.SingerList` | — | [singer_list](https://y.qq.com/ryqq/js/singer_list.chunk.da93a9bb3ade65e025e9.js?max_age=2592000) |
| 商城下单 | `MallTakeOrder` | `music.musicMall.MallBuySvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 交易平台开关 | `GetTradePlatformSwitch` | `music.musicmallcgi.MallBuyLayerCgi` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 视频排行 | `get_video_rank_list` | `music.mvRanking.VideoRank` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 历史榜期 | `get_history_key_list` | `music.mvRanking.VideoRank` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 历史排行 | `get_history_rank_list` | `music.mvRanking.VideoRank` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌曲详情 | `get_song_detail_yqq` | `music.pf_song_detail_svr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 智能分类 | `get_ai_category_content` | `music.playlist.AiPlCategory` | — | [category](https://y.qq.com/ryqq/js/category.chunk.21454d109d07346530d3.js?max_age=2592000) |
| 分类内容 | `get_category_content` | `music.playlist.PlayListCategory` | — | [category](https://y.qq.com/ryqq/js/category.chunk.21454d109d07346530d3.js?max_age=2592000) |
| 全部标签 | `GetAllTag` | `music.playlist.PlaylistSquare` | — | [category](https://y.qq.com/ryqq/js/category.chunk.21454d109d07346530d3.js?max_age=2592000) |
| 歌单广场推荐 | `GetRecommendWhole` | `music.playlist.PlaylistSquare` | — | [category](https://y.qq.com/ryqq/js/category.chunk.21454d109d07346530d3.js?max_age=2592000) |
| 歌单推荐流 | `GetRecommendFeed` | `music.playlist.PlaylistSquare` | — | [index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 曲目电台 | `get_radio_track` | `music.radioProxy.MbTrackRadioSvr` | — | [player_radio](https://y.qq.com/ryqq/js/player_radio.chunk.8001534c4b2724be1d5c.js?max_age=2592000) |
| 相似歌手 | `GetSimilarSingerList` | `music.SimilarSingerSvr` | — | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 歌单详情 | `uniform_get_Dissinfo` | `music.srfDissInfo.aiDissInfo` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 歌单扩展信息 | `getPlExtInfo` | `music.srfDissInfo.PlExtServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 曲目信息 | `CgiGetTrackInfo` | `music.trackInfo.UniformRuleCtrl` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 灰度更新地址 | `queryGray64url` | `music.uniteUpgrade.upgradeSvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 视频信息 | `get_video_info_batch` | `music.video.VideoData` | — | [mv](https://y.qq.com/ryqq/js/mv.chunk.df1287f8e04b914694d1.js?max_age=2592000) |
| 付费提示 | `GetPayAlertH5` | `music.vip.PayAlertSvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 热门分类 | `get_hot_category` | `music.web_category_svr` | — | [index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 歌曲关联MV | `GetMvBySongid` | `MvService.MvInfoProServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 榜单标签 | `GetToplistTag` | `MvService.MvInfoProServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 最新MV | `GetNewMv` | `MvService.MvInfoProServer` | — | [index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| MV分类标签 | `GetAllocTag` | `MvService.MvInfoProServer` | — | [mvList](https://y.qq.com/ryqq/js/mvList.chunk.50358eee5c5ce22ab91e.js?max_age=2592000) |
| 分类MV | `GetAllocMvInfo` | `MvService.MvInfoProServer` | — | [mvList](https://y.qq.com/ryqq/js/mvList.chunk.50358eee5c5ce22ab91e.js?max_age=2592000) |
| 歌手MV | `GetSingerMvList` | `MvService.MvInfoProServer` | — | [singer](https://y.qq.com/ryqq/js/singer.chunk.36153dbdc207af8e3192.js?max_age=2592000) |
| 新碟地区 | `get_new_album_area` | `newalbum.NewAlbumServer` | — | [album](https://y.qq.com/ryqq/js/album.chunk.7a0588aa6aee4b498cc4.js?max_age=2592000)、[index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 新碟信息 | `get_new_album_info` | `newalbum.NewAlbumServer` | — | [album](https://y.qq.com/ryqq/js/album.chunk.7a0588aa6aee4b498cc4.js?max_age=2592000)、[index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 新歌首发 | `get_new_song_info` | `newsong.NewSongServer` | — | [index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 表配置 | `GetTable` | `ocs.ocsapi.OcsSvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 键值配置 | `GetKvs` | `ocs.ocsapi.OcsSvr` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 电台歌曲 | `GetRadiosonglist` | `pf.radiosvr` | — | [player_radio](https://y.qq.com/ryqq/js/player_radio.chunk.8001534c4b2724be1d5c.js?max_age=2592000) |
| 电台列表 | `GetRadiolist` | `pf.radiosvr` | — | [player_radio](https://y.qq.com/ryqq/js/player_radio.chunk.8001534c4b2724be1d5c.js?max_age=2592000)、[radio](https://y.qq.com/ryqq/js/radio.chunk.1c84058852e842b6b6aa.js?max_age=2592000) |
| 分类基础信息 | `get_category_basic` | `playlist.PlayListCategoryServer` | — | [category](https://y.qq.com/ryqq/js/category.chunk.21454d109d07346530d3.js?max_age=2592000) |
| 分类歌单 | `get_playlist_by_category` | `playlist.PlayListPlazaServer` | — | [index](https://y.qq.com/ryqq/js/index.chunk.83ed16141be2d8b18644.js?max_age=2592000) |
| 用户资料 | `get_user_baseinfo_v2` | `userInfo.BaseUserInfoServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 会员状态 | `SRFVipQuery_V2` | `userInfo.VipQueryServer` | — | [common](https://y.qq.com/ryqq/js/common.chunk.f0a5e9dc0f614a574705.js?max_age=2592000) |
| 视频信息 | `get_video_info_batch` | `video.VideoDataServer` | — | [mv](https://y.qq.com/ryqq/js/mv.chunk.df1287f8e04b914694d1.js?max_age=2592000) |
| 相关视频 | `rec_video_byvid` | `video.VideoLogicServer` | — | [mv](https://y.qq.com/ryqq/js/mv.chunk.df1287f8e04b914694d1.js?max_age=2592000) |

## 项目仍在使用的其他元数据方法

以下组合来自项目源码，在本次网页分包中未发现相同组合。相近功能的接口需要单独验证请求参数和响应结构。

| 项目路由 | method | module | 官网相近功能 |
|---|---|---|---|
| /api/getRecommend | get_hot_recommend | playlist.HotRecommendServer | GetRecommendFeed |
| /api/getRecommend | GetFocus | music.musicHall.MusicHallPlatform | GetFocus 的官网模块以 PlatformSvr 结尾 |
| /api/getSingerList | get_singer_list | Music.SingerListServer | GetSingerListIndex |
| /api/getAlbum | CgiGetDiss | srf_diss_info.DissInfoServer | uniform_get_Dissinfo（歌单详情） |

## 热搜字段对照

官网与项目均使用 GetHotkeyForQQMusicMobile 并筛选 type 等于 3 的条目。官网展示前 5 条，项目最多返回 10 条。项目将 title 去除首尾空格后作为 key，id 为本次列表中从 1 开始的序号，不能跨请求作为稳定标识。
