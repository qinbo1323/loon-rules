// 中国移动响应净化：递归删除广告相关字段，本地脚本，不联网、不存数据
const AD_KEY = /(^|_)(ad|ads|advert|advertisement|banner|banners|popup|popups|splash|promotion|promotions|carousel|marketing)(_|$)|adList|adverList|bannerList|popupList|splashAd/i;
function clean(node) {
  if (Array.isArray(node)) {
    return node
      .filter(item => !(item && typeof item === 'object' && (item.isAd === true || item.adFlag === 1 || item.adFlag === '1')))
      .map(clean);
  }
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      if (AD_KEY.test(k)) continue;
      out[k] = clean(v);
    }
    return out;
  }
  return node;
}
try {
  const body = JSON.parse($response.body);
  $done({ body: JSON.stringify(clean(body)) });
} catch (e) {
  $done({});
}
