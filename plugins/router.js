/*
 * 该文件是运行在 Node.js 端的，获取数据的基本的思路就是后端代理，即提供接口路由供前端页面使用，然后在路由内部，我们接收到前端请求后，再发送 HTTP 请求到第三方服务接口，携带相应的请求参数，包括签名的参数字段等等。
 * 对于从第三方接口返回的数据，我们会做一层数据处理，最终提供给前端的数据前端可以直接使用，无需再处理。这样也比较符合真实企业项目的开发规范，即数据的处理放在后端做，前端只做数据渲染和交互。
 */
import axios from 'axios'
import { pinyin } from 'pinyin'
import { Base64 } from 'js-base64'
import qs from 'querystring'
// 获取签名方法
import getSecuritySign from './sign'
import sessionIdGeneratorGet from './sessionIdGeneratorGet'

const ERR_OK = 0
const token = 5381

// 歌曲图片加载失败时使用的默认图片
const fallbackPicUrl =
  'https://y.gtimg.cn/mediastyle/music_v11/extra/default_300x300.jpg?max_age=31536000'

// 公共参数
const commonParams = {
  g_tk: token,
  loginUin: 0,
  hostUin: 0,
  inCharset: 'utf8',
  outCharset: 'utf-8',
  notice: 0,
  needNewCode: 0,
  format: 'json',
  platform: 'yqq.json',
}

// 获取一个随机数值
function getRandomVal(prefix = '') {
  return prefix + (Math.random() + '').replace('0.', '')
}

// 获取一个随机 uid
function getUid() {
  const t = new Date().getUTCMilliseconds()
  return '' + ((Math.round(2147483647 * Math.random()) * t) % 1e10)
}

// 对 axios get 请求的封装
// 修改请求的 headers 值，合并公共请求参数
function get(url, params) {
  return axios.get(url, {
    timeout: 10000,
    responseEncoding: 'utf8',
    headers: {
      referer: 'https://y.qq.com/',
      origin: 'https://y.qq.com/',
    },
    params: Object.assign({}, commonParams, params),
  })
}

// 对 axios post 请求的封装
// 修改请求的 headers 值
function post(url, params) {
  return axios.post(url, params, {
    timeout: 10000,
    responseEncoding: 'utf8',
    headers: {
      referer: 'https://y.qq.com/',
      origin: 'https://y.qq.com/',
      'Content-Type': 'application/json',
    },
  })
}

// 处理歌曲列表
function handleSongList(list) {
  const songList = []

  list.forEach(item => {
    const info = item.songInfo || item
    if (info.pay.pay_play !== 0 || !info.interval) {
      // 过滤付费歌曲和获取不到时长的歌曲
      return
    }

    // 构造歌曲的数据结构
    const song = {
      id: info.id,
      mid: info.mid,
      name: info.name,
      singer: mergeSinger(info.singer),
      url: '', // 在另一个接口获取
      duration: info.interval,
      pic: info.album.mid
        ? `https://y.gtimg.cn/music/photo_new/T002R800x800M000${info.album.mid}.jpg?max_age=2592000`
        : fallbackPicUrl,
      album: info.album.name,
    }

    songList.push(song)
  })

  return songList
}

// 合并多个歌手的姓名
function mergeSinger(singer) {
  const ret = []
  if (!singer) {
    return ''
  }
  singer.forEach(s => {
    ret.push(s.name)
  })
  return ret.join('/')
}

// 注册后端路由
function registerRouter(middlewares) {
  const app = {
    use(path, handler) {
      middlewares.use(path, async (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        try {
          await handler(req, res)
        } catch (error) {
          console.error('[api]', path, error.code || error.message)
          if (res.writableEnded || res.destroyed) return
          res.statusCode = error.code === 'ECONNABORTED' ? 504 : 502
          res.end(JSON.stringify({ code: res.statusCode, message: '上游服务暂不可用' }))
        }
      })
    },
  }

  registerRecommend(app)

  registerSingerList(app)

  registerSingerDetail(app)

  registerSongsUrl(app)

  registerLyric(app)

  registerAlbum(app)

  registerTopList(app)

  registerTopDetail(app)

  registerHotKeys(app)

  registerSearch(app)
}

// 注册推荐列表接口路由
function registerRecommend(app) {
  app.use('/api/getRecommend', (req, res) => {
    // 第三方服务接口 url
    const url = 'https://u.y.qq.com/cgi-bin/musics.fcg'

    // 构造请求 data 参数
    const data = JSON.stringify({
      comm: { ct: 24 },
      recomPlaylist: {
        method: 'get_hot_recommend',
        param: { async: 1, cmd: 2 },
        module: 'playlist.HotRecommendServer',
      },
      focus: {
        module: 'music.musicHall.MusicHallPlatform',
        method: 'GetFocus',
        param: {},
      },
    })

    // 随机数值
    const randomVal = getRandomVal('recom')
    // 计算签名值
    const sign = getSecuritySign(data)

    // 发送 get 请求
    return get(url, {
      sign,
      '-': randomVal,
      data,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        // 处理轮播图数据
        const focusList = data.focus.data.shelf.v_niche[0].v_card
        const sliders = []
        const jumpPrefixMap = {
          10002: 'https://y.qq.com/n/yqq/album/',
          10014: 'https://y.qq.com/n/yqq/playlist/',
          10012: 'https://y.qq.com/n/yqq/mv/v/',
        }
        // 最多获取 10 条数据
        const len = Math.min(focusList.length, 10)
        for (let i = 0; i < len; i++) {
          const item = focusList[i]
          const sliderItem = {}
          // 单个轮播图数据包括 id、pic、link 等字段
          sliderItem.id = item.id
          sliderItem.pic = item.cover
          if (jumpPrefixMap[item.jumptype]) {
            sliderItem.link = jumpPrefixMap[item.jumptype] + (item.subid || item.id) + '.html'
          } else if (item.jumptype === 3001) {
            sliderItem.link = item.id
          }

          sliders.push(sliderItem)
        }

        // 处理推荐歌单数据
        const albumList = data.recomPlaylist.data.v_hot
        const albums = []
        for (let i = 0; i < albumList.length; i++) {
          const item = albumList[i]
          const albumItem = {}
          // 推荐歌单数据包括 id、username、title、pic 等字段
          albumItem.id = item.content_id
          albumItem.username = item.username
          albumItem.title = item.title
          albumItem.pic = item.cover

          albums.push(albumItem)
        }

        // 往前端发送一个标准格式的响应数据，包括成功错误码和数据
        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              sliders,
              albums,
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册歌手列表接口路由
function registerSingerList(app) {
  app.use('/api/getSingerList', (req, res) => {
    const url = 'https://u.y.qq.com/cgi-bin/musics.fcg'
    const HOT_NAME = '热'

    const data = JSON.stringify({
      comm: { ct: 24, cv: 0 },
      singerList: {
        module: 'Music.SingerListServer',
        method: 'get_singer_list',
        param: {
          area: -100,
          sex: -100,
          genre: -100,
          index: -100,
          sin: 0,
          cur_page: 1,
        },
      },
    })

    const randomKey = getRandomVal('getUCGI')
    const sign = getSecuritySign(data)

    return get(url, {
      sign,
      '-': randomKey,
      data,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        // 处理歌手列表数据
        const singerList = data.singerList.data.singerlist

        // 构造歌手 Map 数据结构
        const singerMap = {
          hot: {
            title: HOT_NAME,
            list: map(singerList.slice(0, 10)),
          },
        }

        singerList.forEach(item => {
          // 把歌手名转成拼音
          const p = pinyin(item.singer_name)
          if (!p || !p.length) {
            return
          }
          // 获取歌手名拼音的首字母
          const key = p[0][0].slice(0, 1).toUpperCase()
          if (key) {
            if (!singerMap[key]) {
              singerMap[key] = {
                title: key,
                list: [],
              }
            }
            // 每个字母下面会有多名歌手
            singerMap[key].list.push(map([item])[0])
          }
        })

        // 热门歌手
        const hot = []
        // 字母歌手
        const letter = []

        // 遍历处理 singerMap，让结果有序
        for (const key in singerMap) {
          const item = singerMap[key]
          if (item.title.match(/[a-zA-Z]/)) {
            letter.push(item)
          } else if (item.title === HOT_NAME) {
            hot.push(item)
          }
        }
        // 按字母顺序排序
        letter.sort((a, b) => {
          return a.title.charCodeAt(0) - b.title.charCodeAt(0)
        })

        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              singers: hot.concat(letter),
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })

  // 做一层数据映射，构造单个 singer 数据结构
  function map(singerList) {
    return singerList.map(item => {
      return {
        id: item.singer_id,
        mid: item.singer_mid,
        name: item.singer_name,
        pic: item.singer_pic.replace(/\.webp$/, '.jpg').replace('150x150', '800x800'),
      }
    })
  }
}

// 注册歌手详情接口路由
function registerSingerDetail(app) {
  app.use('/api/getSingerDetail', (req, res) => {
    const url = 'https://u.y.qq.com/cgi-bin/musics.fcg'

    const queryString = req.url.split('?')[1]
    const query = qs.parse(queryString)

    const data = JSON.stringify({
      comm: { ct: 24, cv: 0 },
      singerSongList: {
        method: 'GetSingerSongList',
        param: { order: 1, singerMid: query.mid, begin: 0, num: 100 },
        module: 'musichall.song_list_server',
      },
    })

    const randomKey = getRandomVal('getSingerSong')
    const sign = getSecuritySign(data)

    return get(url, {
      sign,
      '-': randomKey,
      data,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        const list = data.singerSongList.data.songList
        // 歌单详情、榜单详情接口都有类似处理逻辑，固封装成函数
        const songList = handleSongList(list)

        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              songs: songList,
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册歌曲 url 获取接口路由
// 因为歌曲的 url 每天都在变化，所以需要单独的接口根据歌曲的 mid 获取
function registerSongsUrl(app) {
  app.use('/api/getSongsUrl', (req, res) => {
    const queryString = req.url.split('?')[1]
    const query = qs.parse(queryString)
    const mid = [query['mid[]'] ?? query.mid].flat().filter(Boolean)

    let midGroup = []
    // 第三方接口只支持最多处理 100 条数据，所以如果超过 100 条数据，我们要把数据按每组 100 条切割，发送多个请求
    if (mid.length > 100) {
      const groupLen = Math.ceil(mid.length / 100)
      for (let i = 0; i < groupLen; i++) {
        midGroup.push(mid.slice(i * 100, 100 * (i + 1)))
      }
    } else {
      midGroup = [mid]
    }

    // 以歌曲的 mid 为 key，存储歌曲 URL
    const urlMap = {}

    // 处理返回的 mid
    function process(mid) {
      const data = {
        req_0: {
          module: 'vkey.GetVkeyServer',
          method: 'CgiGetVkey',
          param: {
            guid: getUid(),
            songmid: mid,
            songtype: new Array(mid.length).fill(0),
            uin: '0',
            loginflag: 0,
            platform: '23',
            h5to: 'speed',
          },
        },
        comm: {
          g_tk: token,
          uin: '0',
          format: 'json',
          platform: 'h5',
        },
      }

      const sign = getSecuritySign(JSON.stringify(data))
      const url = `https://u.y.qq.com/cgi-bin/musics.fcg?_=${getRandomVal()}&sign=${sign}`

      // 发送 post 请求
      return post(url, data).then(response => {
        const data = response.data
        if (data.code === ERR_OK) {
          const midInfo = data.req_0.data.midurlinfo
          const sip = data.req_0.data.sip
          const domain = sip[sip.length - 1]
          midInfo.forEach(info => {
            // 获取歌曲的真实播放 URL
            urlMap[info.songmid] = domain + info.purl
          })
        }
      })
    }

    // 构造多个 Promise 请求
    const requests = midGroup.map(mid => {
      return process(mid)
    })

    // 并行发送多个请求
    return Promise.all(requests).then(() => {
      // 所有请求响应完毕，urlMap 也就构造完毕了
      res.end(
        JSON.stringify({
          code: ERR_OK,
          result: {
            map: urlMap,
          },
        })
      )
    })
  })
}

// 注册歌词接口
function registerLyric(app) {
  app.use('/api/getLyric', (req, res) => {
    const url = 'https://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg'
    const queryString = req.url.split('?')[1]
    const query = qs.parse(queryString)

    return get(url, {
      '-': 'MusicJsonCallback_lrc',
      pcachetime: +new Date(),
      songmid: query.mid,
      g_tk_new_20200303: token,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              lyric: Base64.decode(data.lyric),
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册歌单专辑接口
function registerAlbum(app) {
  app.use('/api/getAlbum', (req, res) => {
    const queryString = req.url.split('?')[1]
    const query = qs.parse(queryString)

    const data = {
      req_0: {
        module: 'srf_diss_info.DissInfoServer',
        method: 'CgiGetDiss',
        param: {
          disstid: Number(query.id),
          onlysonglist: 1,
          song_begin: 0,
          song_num: 100,
        },
      },
      comm: {
        g_tk: token,
        uin: '0',
        format: 'json',
        platform: 'h5',
      },
    }

    const sign = getSecuritySign(JSON.stringify(data))

    const url = `https://u.y.qq.com/cgi-bin/musics.fcg?_=${getRandomVal()}&sign=${sign}`

    return post(url, data).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        const list = data.req_0.data.songlist
        const songList = handleSongList(list)

        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              songs: songList,
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册排行榜接口
function registerTopList(app) {
  app.use('/api/getTopList', (req, res) => {
    const url = 'https://u.y.qq.com/cgi-bin/musics.fcg'

    const data = JSON.stringify({
      comm: { ct: 24 },
      toplist: {
        module: 'musicToplist.ToplistInfoServer',
        method: 'GetAll',
        param: {},
      },
    })

    const randomKey = getRandomVal('recom')
    const sign = getSecuritySign(data)

    return get(url, {
      sign,
      '-': randomKey,
      data,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        const topList = []
        const group = data.toplist.data.group

        group.forEach(item => {
          item.toplist.forEach(listItem => {
            topList.push({
              id: listItem.topId,
              pic: listItem.frontPicUrl,
              name: listItem.title,
              period: listItem.period,
              songList: listItem.song.map(songItem => {
                return {
                  id: songItem.songId,
                  singerName: songItem.singerName,
                  songName: songItem.title,
                }
              }),
            })
          })
        })

        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              topList,
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册排行榜详情接口
function registerTopDetail(app) {
  app.use('/api/getTopDetail', (req, res) => {
    const queryString = req.url.split('?')[1]
    const query = qs.parse(queryString)
    const url = 'https://u.y.qq.com/cgi-bin/musics.fcg'
    const { id, period } = query

    const data = JSON.stringify({
      detail: {
        module: 'musicToplist.ToplistInfoServer',
        method: 'GetDetail',
        param: {
          topId: Number(id),
          offset: 0,
          num: 100,
          period,
        },
      },
      comm: {
        ct: 24,
        cv: 0,
      },
    })

    const randomKey = getRandomVal('getUCGI')
    const sign = getSecuritySign(data)

    return get(url, {
      sign,
      '-': randomKey,
      data,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        const list = data.detail.data.songInfoList
        const songList = handleSongList(list)

        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              songs: songList,
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册热门搜索接口
function registerHotKeys(app) {
  app.use('/api/getHotKeys', (req, res) => {
    const url = 'https://c.y.qq.com/splcloud/fcgi-bin/gethotkey.fcg'

    return get(url, {
      g_tk_new_20200303: token,
    }).then(response => {
      const data = response.data
      if (data.code === ERR_OK) {
        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              hotKeys: data.data.hotkey
                .map(key => {
                  return {
                    key: key.k,
                    id: key.n,
                  }
                })
                .slice(0, 10),
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

// 注册搜索查询接口
function registerSearch(app) {
  app.use('/api/search', (req, res) => {
    // const url = 'https://c.y.qq.com/soso/fcgi-bin/search_for_qq_cp'
    const queryString = req.url.split('?')[1]
    const queryResult = qs.parse(queryString)
    const { query, page, showSinger } = queryResult

    // const data = {
    //   _: getRandomVal(),
    //   g_tk_new_20200303: token,
    //   w: query,
    //   p: page,
    //   perpage: 20,
    //   n: 20,
    //   zhidaqu: 1,
    //   catZhida: showSinger === 'true' ? 1 : 0,
    //   t: 0,
    //   flag: 1,
    //   ie: 'utf-8',
    //   sem: 1,
    //   aggr: 0,
    //   remoteplace: 'txt.mqq.all',
    //   uin: '0',
    //   needNewCode: 1,
    //   platform: 'h5',
    //   format: 'json',
    // }

    const params = {
      comm: {
        // g_tk: 5381,
        uin: getUid(),
        format: 'json',
        inCharset: 'utf-8',
        outCharset: 'utf-8',
        notice: 0,
        // platform: 'h5',
        platform: 'yqq.json',
        needNewCode: 1,
        ct: 23,
        cv: 0,
      },
      req_0: {
        method: 'DoSearchForQQMusicDesktop',
        module: 'music.search.SearchCgiService',
        param: {
          remoteplace: 'txt.mqq.all',
          // remoteplace: 'yqq.yqq.yqq',
          searchid: sessionIdGeneratorGet(3),
          // search_type: showSinger == 'true' ? 1 : 0,
          search_type: 0,
          query: query,
          page_num: Number(page),
          num_per_page: 20,
        },
      },
    }

    const url = `https://u.y.qq.com/cgi-bin/musicu.fcg`
    // 签名不知道关键参数
    // const url = `https://u.y.qq.com/cgi-bin/musicu.fcg?_=${getRandomVal()}&sign=${getSecuritySign(
    //   JSON.stringify(params)
    // )}`
    // const url = `https://u.y.qq.com/cgi-bin/musicu.fcg?_=${getRandomVal()}&_webcgikey=DoSearchForQQMusicDesktop`

    /**
     * ------------------
     * id:
     * song: 3,
     * album: 4,
     * playlist: 6,
     * user: 13,
     * lyric: 5,
     * mv: 7
     * ------------------
     * type:
     * song: 0,
     * album: 2,
     * mv: 4,
     * playlist: 3,
     * user: 8,
     * lyric: 7
     */
    return post(url, params).then(response => {
      // const data = response.data
      const block = response.data?.req_0
      const data = block?.data
      if (block?.code === ERR_OK && (data?.code ?? ERR_OK) === ERR_OK && data?.body) {
        const songList = []
        const songData = data.body.song
        const list = songData.list

        list.forEach(item => {
          const info = item
          // if (info.pay.payplay !== 0 || !info.interval) {
          if (info.pay.pay_play !== 0 || !info.interval) {
            // 过滤付费歌曲
            return
          }

          const song = {
            // id: info.songid,
            id: info.id,
            // mid: info.songmid,
            mid: info.mid,
            // name: info.songname,
            name: info.name,
            singer: mergeSinger(info.singer),
            url: '',
            duration: info.interval,
            // pic: info.albumm.id
            pic: info.album.pmid
              ? // ? `https://y.gtimg.cn/music/photo_new/T002R800x800M000${info.albummid}.jpg?max_age=2592000`
                `https://y.gtimg.cn/music/photo_new/T002R800x800M000${info.album.pmid}.jpg?max_age=2592000`
              : fallbackPicUrl,
            album: info.album.name,
          }
          songList.push(song)
        })

        let singer
        // const zhida = data.data.zhida
        const zhida = showSinger === 'true' && data.body.zhida?.list
        // !!！应该是该为1了
        // if (zhida && zhida.type === 2) {
        if (zhida?.[0]?.type === 1 && zhida[0].pic) {
          const mid = zhida[0].pic
            .slice(0, zhida[0].pic.length - 6)
            .replace('http://y.gtimg.cn/music/photo_new/T001R150x150M000', '')
          singer = {
            // id: zhida.singerid,
            id: zhida[0].id,
            // name: zhida.singername,
            name: zhida[0].title,
            // pic: `https://y.gtimg.cn/music/photo_new/T001R800x800M000${zhida.singermid}.jpg?max_age=2592000`,
            // pic: zhida[0].pic,
            pic: `https://y.gtimg.cn/music/photo_new/T001R800x800M000${mid}.jpg?max_age=2592000`,
            // mid: zhida.singermid,
            mid: mid,
          }
        }

        // !!! 接口被做处理，web端搜索接口默认为10条
        // !!! 改为桌面端
        // const { curnum, curpage, totalnum } = songData
        const hasMore = list.length > 0 && Number(page) * 20 < data.meta?.sum

        res.end(
          JSON.stringify({
            code: ERR_OK,
            result: {
              songs: songList,
              singer,
              hasMore,
            },
          })
        )
      } else {
        throw new Error('Upstream error: ' + data?.code)
      }
    })
  })
}

const apiPlugin = () => ({
  name: 'api-plugin',
  configureServer(server) {
    // 返回一个在内部中间件安装后
    // 被调用的后置钩子
    registerRouter(server.middlewares)
  },
  configurePreviewServer(server) {
    registerRouter(server.middlewares)
  },
})

export default apiPlugin

// module.exports = registerRouter;
