var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/data/seed.ts
var SEED_ROWS;
var init_seed = __esm({
  "src/data/seed.ts"() {
    "use strict";
    SEED_ROWS = {
      "timeline": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/dashboard",
          "\u8D77\u59CB\u65F6\u523B": "0",
          "\u5C31\u7EEA\u65F6\u523B": "3200",
          "\u767B\u8BB0\u7F16\u53F7": "TIME-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u9996\u9875\u4EEA\u8868\u76D8\u52A0\u8F7D\u5E8F\u5217"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/products",
          "\u8D77\u59CB\u65F6\u523B": "0",
          "\u5C31\u7EEA\u65F6\u523B": "4800",
          "\u767B\u8BB0\u7F16\u53F7": "TIME-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u5546\u54C1\u5217\u8868\u9875\u52A0\u8F7D\u8F83\u6162"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/checkout",
          "\u8D77\u59CB\u65F6\u523B": "0",
          "\u5C31\u7EEA\u65F6\u523B": "5600",
          "\u767B\u8BB0\u7F16\u53F7": "TIME-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u7ED3\u7B97\u9875\u52A0\u8F7D\u6700\u6162"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/profile",
          "\u8D77\u59CB\u65F6\u523B": "0",
          "\u5C31\u7EEA\u65F6\u523B": "2100",
          "\u767B\u8BB0\u7F16\u53F7": "TIME-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u4E2A\u4EBA\u4E2D\u5FC3\u5F85\u5BA1\u6838"
        },
        {
          "id": 5,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/search",
          "\u8D77\u59CB\u65F6\u523B": "0",
          "\u5C31\u7EEA\u65F6\u523B": "1800",
          "\u767B\u8BB0\u7F16\u53F7": "TIME-0005",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u641C\u7D22\u9875\u8349\u7A3F"
        }
      ],
      "dns": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u89E3\u6790\u57DF\u540D": "api.example.com",
          "\u89E3\u6790\u8017\u65F6": "42",
          "\u8FD4\u56DE\u5730\u5740": "192.168.1.100,10.0.0.1",
          "\u767B\u8BB0\u7F16\u53F7": "DNS-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4E3BAPI\u57DF\u540D\u89E3\u6790"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u89E3\u6790\u57DF\u540D": "cdn.example.com",
          "\u89E3\u6790\u8017\u65F6": "15",
          "\u8FD4\u56DE\u5730\u5740": "203.0.113.50",
          "\u767B\u8BB0\u7F16\u53F7": "DNS-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "CDN\u57DF\u540D\u89E3\u6790\u5F88\u5FEB"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u89E3\u6790\u57DF\u540D": "analytics.example.com",
          "\u89E3\u6790\u8017\u65F6": "280",
          "\u8FD4\u56DE\u5730\u5740": "198.51.100.20",
          "\u767B\u8BB0\u7F16\u53F7": "DNS-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5206\u6790\u670D\u52A1\u89E3\u6790\u504F\u6162"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u89E3\u6790\u57DF\u540D": "images.example.com",
          "\u89E3\u6790\u8017\u65F6": "68",
          "\u8FD4\u56DE\u5730\u5740": "192.0.2.80",
          "\u767B\u8BB0\u7F16\u53F7": "DNS-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u56FE\u7247\u57DF\u540D\u65B0\u63A5\u5165"
        }
      ],
      "tcp": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u76EE\u6807\u5730\u5740": "api.example.com:443",
          "\u63E1\u624B\u8017\u65F6": "25",
          "\u590D\u7528\u6807\u8BB0": "\u662F",
          "\u767B\u8BB0\u7F16\u53F7": "TCP-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "API\u8FDE\u63A5\u590D\u7528"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u76EE\u6807\u5730\u5740": "cdn.example.com:443",
          "\u63E1\u624B\u8017\u65F6": "12",
          "\u590D\u7528\u6807\u8BB0": "\u662F",
          "\u767B\u8BB0\u7F16\u53F7": "TCP-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "CDN\u8FDE\u63A5\u590D\u7528"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u76EE\u6807\u5730\u5740": "analytics.example.com:443",
          "\u63E1\u624B\u8017\u65F6": "85",
          "\u590D\u7528\u6807\u8BB0": "\u5426",
          "\u767B\u8BB0\u7F16\u53F7": "TCP-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5206\u6790\u670D\u52A1\u9700\u65B0\u5EFA\u8FDE\u63A5"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u76EE\u6807\u5730\u5740": "images.example.com:443",
          "\u63E1\u624B\u8017\u65F6": "18",
          "\u590D\u7528\u6807\u8BB0": "\u662F",
          "\u767B\u8BB0\u7F16\u53F7": "TCP-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u56FE\u7247CDN\u65B0\u8FDE\u63A5"
        }
      ],
      "ssl": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BC1\u4E66\u57DF\u540D": "api.example.com",
          "\u534F\u8BAE\u7248\u672C": "TLS 1.3",
          "\u63E1\u624B\u8017\u65F6": "45",
          "\u767B\u8BB0\u7F16\u53F7": "SSL-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "TLS 1.3\u4F18\u79C0"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BC1\u4E66\u57DF\u540D": "cdn.example.com",
          "\u534F\u8BAE\u7248\u672C": "TLS 1.3",
          "\u63E1\u624B\u8017\u65F6": "30",
          "\u767B\u8BB0\u7F16\u53F7": "SSL-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "CDN TLS\u6027\u80FD\u4F73"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BC1\u4E66\u57DF\u540D": "analytics.example.com",
          "\u534F\u8BAE\u7248\u672C": "TLS 1.2",
          "\u63E1\u624B\u8017\u65F6": "120",
          "\u767B\u8BB0\u7F16\u53F7": "SSL-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u9700\u5347\u7EA7TLS 1.3"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u8BC1\u4E66\u57DF\u540D": "images.example.com",
          "\u534F\u8BAE\u7248\u672C": "TLS 1.3",
          "\u63E1\u624B\u8017\u65F6": "38",
          "\u767B\u8BB0\u7F16\u53F7": "SSL-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u5F85\u5BA1\u6838TLS\u914D\u7F6E"
        }
      ],
      "ttfb": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BF7\u6C42URL": "/api/dashboard",
          "TTFB\u6BEB\u79D2": "120",
          "\u670D\u52A1\u54CD\u5E94": "200",
          "\u767B\u8BB0\u7F16\u53F7": "TTFB-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4EEA\u8868\u76D8API\u6B63\u5E38"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u8BF7\u6C42URL": "/api/products",
          "TTFB\u6BEB\u79D2": "850",
          "\u670D\u52A1\u54CD\u5E94": "200",
          "\u767B\u8BB0\u7F16\u53F7": "TTFB-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u5546\u54C1\u5217\u8868API TTFB\u504F\u9AD8"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BF7\u6C42URL": "/api/search",
          "TTFB\u6BEB\u79D2": "95",
          "\u670D\u52A1\u54CD\u5E94": "200",
          "\u767B\u8BB0\u7F16\u53F7": "TTFB-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u641C\u7D22API\u5FEB\u901F"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u8BF7\u6C42URL": "/api/analytics",
          "TTFB\u6BEB\u79D2": "2200",
          "\u670D\u52A1\u54CD\u5E94": "503",
          "\u767B\u8BB0\u7F16\u53F7": "TTFB-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u5206\u6790\u670D\u52A1\u8D85\u65F6\u9700\u5173\u6CE8"
        },
        {
          "id": 5,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u8BF7\u6C42URL": "/api/profile",
          "TTFB\u6BEB\u79D2": "160",
          "\u670D\u52A1\u54CD\u5E94": "200",
          "\u767B\u8BB0\u7F16\u53F7": "TTFB-0005",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u7528\u6237\u4FE1\u606FAPI\u8349\u7A3F"
        }
      ],
      "fcp": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u7ED8\u5236\u5143\u7D20": "header-logo",
          "\u7ED8\u5236\u65F6\u523B": "1200",
          "\u5C4F\u5E55\u5360\u6BD4": "8%",
          "\u767B\u8BB0\u7F16\u53F7": "FCP-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u9876\u90E8logo\u9996\u6B21\u7ED8\u5236"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u7ED8\u5236\u5143\u7D20": "hero-banner",
          "\u7ED8\u5236\u65F6\u523B": "1800",
          "\u5C4F\u5E55\u5360\u6BD4": "45%",
          "\u767B\u8BB0\u7F16\u53F7": "FCP-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u9996\u9875\u4E3B\u56FE\u7ED8\u5236"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u7ED8\u5236\u5143\u7D20": "nav-menu",
          "\u7ED8\u5236\u65F6\u523B": "850",
          "\u5C4F\u5E55\u5360\u6BD4": "15%",
          "\u767B\u8BB0\u7F16\u53F7": "FCP-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5BFC\u822A\u83DC\u5355\u5FEB\u901F\u7ED8\u5236"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u7ED8\u5236\u5143\u7D20": "product-grid",
          "\u7ED8\u5236\u65F6\u523B": "2500",
          "\u5C4F\u5E55\u5360\u6BD4": "60%",
          "\u767B\u8BB0\u7F16\u53F7": "FCP-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u5546\u54C1\u7F51\u683C\u7ED8\u5236\u504F\u6162"
        }
      ],
      "lcp": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u5143\u7D20\u6807\u7B7E": "img.hero-banner",
          "\u5448\u73B0\u65F6\u523B": "3200",
          "\u52A0\u8F7D\u6765\u6E90": "CDN",
          "\u767B\u8BB0\u7F16\u53F7": "LCP-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4E3B\u56FECDN\u52A0\u8F7D"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u5143\u7D20\u6807\u7B7E": "div.product-grid",
          "\u5448\u73B0\u65F6\u523B": "4100",
          "\u52A0\u8F7D\u6765\u6E90": "\u7F51\u7EDC",
          "\u767B\u8BB0\u7F16\u53F7": "LCP-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u5546\u54C1\u7F51\u683C\u5448\u73B0\u4EE3\u5165"
        },
        {
          "id": 3,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u5143\u7D20\u6807\u7B7E": "img.carousel-main",
          "\u5448\u73B0\u65F6\u523B": "2800",
          "\u52A0\u8F7D\u6765\u6E90": "\u9884\u52A0\u8F7D",
          "\u767B\u8BB0\u7F16\u53F7": "LCP-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u8F6E\u64AD\u56FE\u9884\u52A0\u8F7D\u6548\u679C\u4F73"
        },
        {
          "id": 4,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u5143\u7D20\u6807\u7B7E": "video.promo",
          "\u5448\u73B0\u65F6\u523B": "6500",
          "\u52A0\u8F7D\u6765\u6E90": "\u7F51\u7EDC",
          "\u767B\u8BB0\u7F16\u53F7": "LCP-0004",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u89C6\u9891\u8D44\u6E90LCP\u8FC7\u5927"
        }
      ],
      "fid": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4E8B\u4EF6\u7C7B\u578B": "click",
          "\u8F93\u5165\u5EF6\u8FDF": "45",
          "\u5904\u7406\u8017\u65F6": "12",
          "\u767B\u8BB0\u7F16\u53F7": "FID-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u6309\u94AE\u70B9\u51FB\u54CD\u5E94\u5FEB"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4E8B\u4EF6\u7C7B\u578B": "keydown",
          "\u8F93\u5165\u5EF6\u8FDF": "85",
          "\u5904\u7406\u8017\u65F6": "8",
          "\u767B\u8BB0\u7F16\u53F7": "FID-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u641C\u7D22\u6846\u8F93\u5165\u6B63\u5E38"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u4E8B\u4EF6\u7C7B\u578B": "scroll",
          "\u8F93\u5165\u5EF6\u8FDF": "320",
          "\u5904\u7406\u8017\u65F6": "65",
          "\u767B\u8BB0\u7F16\u53F7": "FID-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u6EDA\u52A8\u5EF6\u8FDF\u9700\u4F18\u5316"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u4E8B\u4EF6\u7C7B\u578B": "touchstart",
          "\u8F93\u5165\u5EF6\u8FDF": "55",
          "\u5904\u7406\u8017\u65F6": "16",
          "\u767B\u8BB0\u7F16\u53F7": "FID-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u79FB\u52A8\u7AEF\u89E6\u63A7\u826F\u597D"
        }
      ],
      "tti": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u5C31\u7EEA\u65F6\u523B": "3800",
          "\u957F\u4EFB\u52A1\u6570": "3",
          "\u963B\u585E\u56E0\u7D20": "\u5927\u578BJS\u89E3\u6790",
          "\u767B\u8BB0\u7F16\u53F7": "TTI-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4EEA\u8868\u76D8\u4EA4\u4E92\u5C31\u7EEA\u8FBE\u6807"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u5C31\u7EEA\u65F6\u523B": "7500",
          "\u957F\u4EFB\u52A1\u6570": "12",
          "\u963B\u585E\u56E0\u7D20": "\u7B2C\u4E09\u65B9\u811A\u672CSDK",
          "\u767B\u8BB0\u7F16\u53F7": "TTI-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u5927\u91CF\u957F\u4EFB\u52A1\u963B\u585ETTI"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u5C31\u7EEA\u65F6\u523B": "4200",
          "\u957F\u4EFB\u52A1\u6570": "5",
          "\u963B\u585E\u56E0\u7D20": "\u56FE\u7247\u61D2\u52A0\u8F7D\u521D\u59CB\u5316",
          "\u767B\u8BB0\u7F16\u53F7": "TTI-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u61D2\u52A0\u8F7D\u5F71\u54CDTTI"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u5C31\u7EEA\u65F6\u523B": "3100",
          "\u957F\u4EFB\u52A1\u6570": "2",
          "\u963B\u585E\u56E0\u7D20": "CSS\u52A8\u753B\u5F15\u64CE\u542F\u52A8",
          "\u767B\u8BB0\u7F16\u53F7": "TTI-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u52A8\u753B\u4F18\u5316\u540ETTI\u6539\u5584"
        }
      ],
      "slow": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u8D44\u6E90\u8DEF\u5F84": "/assets/vendor-bundle.js",
          "\u52A0\u8F7D\u8017\u65F6": "4800",
          "\u963B\u585E\u5F71\u54CD": "\u963B\u585E\u9996\u5C4F\u6E32\u67D3\u7EA64.8\u79D2",
          "\u767B\u8BB0\u7F16\u53F7": "SLOW-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "vendor\u5305\u8FC7\u5927\u9700\u62C6\u5305"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u8D44\u6E90\u8DEF\u5F84": "https://cdn.example.com/hero-image.jpg",
          "\u52A0\u8F7D\u8017\u65F6": "3500",
          "\u963B\u585E\u5F71\u54CD": "LCP\u4E25\u91CD\u5EF6\u8FDF",
          "\u767B\u8BB0\u7F16\u53F7": "SLOW-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4E3B\u56FE\u672A\u538B\u7F29\u5F71\u54CDLCP"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8D44\u6E90\u8DEF\u5F84": "/assets/styles.css",
          "\u52A0\u8F7D\u8017\u65F6": "980",
          "\u963B\u585E\u5F71\u54CD": "CSS\u963B\u585E\u89E3\u6790",
          "\u767B\u8BB0\u7F16\u53F7": "SLOW-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "CSS\u6587\u4EF6\u9002\u4E2D"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u8D44\u6E90\u8DEF\u5F84": "https://analytics.example.com/sdk.js",
          "\u52A0\u8F7D\u8017\u65F6": "2200",
          "\u963B\u585E\u5F71\u54CD": "\u5206\u6790SDK\u5EF6\u8FDF\u6587\u6863\u89E3\u6790",
          "\u767B\u8BB0\u7F16\u53F7": "SLOW-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u7B2C\u4E09\u65B9SDK\u5F71\u54CD\u52A0\u8F7D"
        }
      ],
      "priority": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8D44\u6E90\u8DEF\u5F84": "/assets/main.js",
          "\u8BF7\u6C42\u4F18\u5148\u7EA7": "High",
          "\u83B7\u53D6\u6B21\u5E8F": "1",
          "\u767B\u8BB0\u7F16\u53F7": "PRIO-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4E3BJS\u9AD8\u4F18\u5148\u7EA7"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8D44\u6E90\u8DEF\u5F84": "/assets/styles.css",
          "\u8BF7\u6C42\u4F18\u5148\u7EA7": "Highest",
          "\u83B7\u53D6\u6B21\u5E8F": "2",
          "\u767B\u8BB0\u7F16\u53F7": "PRIO-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "CSS\u6700\u9AD8\u4F18\u5148\u7EA7"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u8D44\u6E90\u8DEF\u5F84": "/assets/font.woff2",
          "\u8BF7\u6C42\u4F18\u5148\u7EA7": "Low",
          "\u83B7\u53D6\u6B21\u5E8F": "5",
          "\u767B\u8BB0\u7F16\u53F7": "PRIO-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5B57\u4F53\u4F18\u5148\u7EA7\u9700\u63D0\u5347"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u8D44\u6E90\u8DEF\u5F84": "/assets/analytics.js",
          "\u8BF7\u6C42\u4F18\u5148\u7EA7": "Lowest",
          "\u83B7\u53D6\u6B21\u5E8F": "8",
          "\u767B\u8BB0\u7F16\u53F7": "PRIO-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u5206\u6790\u811A\u672C\u6700\u4F4E\u4F18\u5148\u7EA7\u6B63\u786E"
        }
      ],
      "block": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u963B\u585E\u8D44\u6E90": "/assets/vendor-bundle.js",
          "\u963B\u585E\u7C7B\u578B": "Render-blocking",
          "\u963B\u585E\u65F6\u957F": "3500",
          "\u767B\u8BB0\u7F16\u53F7": "BLOC-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "vendor\u5305\u963B\u585E\u6E32\u67D3"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u963B\u585E\u8D44\u6E90": "/assets/styles.css",
          "\u963B\u585E\u7C7B\u578B": "Style-blocking",
          "\u963B\u585E\u65F6\u957F": "450",
          "\u767B\u8BB0\u7F16\u53F7": "BLOC-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "CSS\u963B\u585E\u6837\u5F0F\u4F46\u53EF\u63A5\u53D7"
        },
        {
          "id": 3,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u963B\u585E\u8D44\u6E90": "https://fonts.googleapis.com/css",
          "\u963B\u585E\u7C7B\u578B": "Font-blocking",
          "\u963B\u585E\u65F6\u957F": "1200",
          "\u767B\u8BB0\u7F16\u53F7": "BLOC-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5916\u90E8\u5B57\u4F53\u963B\u585E"
        },
        {
          "id": 4,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u963B\u585E\u8D44\u6E90": "/assets/lazy-module.js",
          "\u963B\u585E\u7C7B\u578B": "Parser-blocking",
          "\u963B\u585E\u65F6\u957F": "250",
          "\u767B\u8BB0\u7F16\u53F7": "BLOC-0004",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u61D2\u52A0\u8F7D\u6A21\u5757\u89E3\u6790\u963B\u585E"
        }
      ],
      "render": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9636\u6BB5\u540D\u79F0": "parse_html",
          "\u5F00\u59CB\u65F6\u523B": "200",
          "\u7ED3\u675F\u65F6\u523B": "680",
          "\u767B\u8BB0\u7F16\u53F7": "REND-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "HTML\u89E3\u6790480ms"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9636\u6BB5\u540D\u79F0": "style_recalc",
          "\u5F00\u59CB\u65F6\u523B": "700",
          "\u7ED3\u675F\u65F6\u523B": "950",
          "\u767B\u8BB0\u7F16\u53F7": "REND-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u6837\u5F0F\u91CD\u7B97250ms"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u9636\u6BB5\u540D\u79F0": "layout",
          "\u5F00\u59CB\u65F6\u523B": "960",
          "\u7ED3\u675F\u65F6\u523B": "1800",
          "\u767B\u8BB0\u7F16\u53F7": "REND-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5E03\u5C40\u8BA1\u7B97840ms\u504F\u6162"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u9636\u6BB5\u540D\u79F0": "paint",
          "\u5F00\u59CB\u65F6\u523B": "1810",
          "\u7ED3\u675F\u65F6\u523B": "2100",
          "\u767B\u8BB0\u7F16\u53F7": "REND-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u7ED8\u5236\u9636\u6BB5290ms\u6B63\u5E38"
        },
        {
          "id": 5,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u9636\u6BB5\u540D\u79F0": "composite",
          "\u5F00\u59CB\u65F6\u523B": "2110",
          "\u7ED3\u675F\u65F6\u523B": "2380",
          "\u767B\u8BB0\u7F16\u53F7": "REND-0005",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u5408\u6210\u9636\u6BB5270ms"
        }
      ],
      "gc": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u56DE\u6536\u7C7B\u578B": "Minor GC",
          "\u56DE\u6536\u65F6\u523B": "1500",
          "\u91CA\u653E\u4F53\u79EF": "32MB",
          "\u767B\u8BB0\u7F16\u53F7": "GC-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u65B0\u751F\u4EE3\u56DE\u6536"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u56DE\u6536\u7C7B\u578B": "Scavenge",
          "\u56DE\u6536\u65F6\u523B": "3800",
          "\u91CA\u653E\u4F53\u79EF": "48MB",
          "\u767B\u8BB0\u7F16\u53F7": "GC-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u6E05\u9664\u56DE\u6536\u6709\u6548"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u56DE\u6536\u7C7B\u578B": "Mark-Sweep",
          "\u56DE\u6536\u65F6\u523B": "5500",
          "\u91CA\u653E\u4F53\u79EF": "256MB",
          "\u767B\u8BB0\u7F16\u53F7": "GC-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5168\u91CF\u6807\u8BB0\u6E05\u9664\u8017\u65F6\u6CE8\u610F"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u56DE\u6536\u7C7B\u578B": "Incremental GC",
          "\u56DE\u6536\u65F6\u523B": "7200",
          "\u91CA\u653E\u4F53\u79EF": "64MB",
          "\u767B\u8BB0\u7F16\u53F7": "GC-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u589E\u91CF\u56DE\u6536\u51CF\u5C11\u5361\u987F"
        }
      ],
      "event": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4E8B\u4EF6\u7C7B\u578B": "click",
          "\u6355\u83B7\u65F6\u95F4": "2026-09-01",
          "\u5904\u7406\u8017\u65F6": "15",
          "\u767B\u8BB0\u7F16\u53F7": "EVEN-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u70B9\u51FB\u4E8B\u4EF6\u54CD\u5E94<16ms"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4E8B\u4EF6\u7C7B\u578B": "scroll",
          "\u6355\u83B7\u65F6\u95F4": "2026-09-02",
          "\u5904\u7406\u8017\u65F6": "62",
          "\u767B\u8BB0\u7F16\u53F7": "EVEN-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u6EDA\u52A8\u4E8B\u4EF6\u9700\u8981\u8282\u6D41\u4F18\u5316"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4E8B\u4EF6\u7C7B\u578B": "input",
          "\u6355\u83B7\u65F6\u95F4": "2026-09-03",
          "\u5904\u7406\u8017\u65F6": "8",
          "\u767B\u8BB0\u7F16\u53F7": "EVEN-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u8F93\u5165\u4E8B\u4EF6\u5FEB\u901F"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u4E8B\u4EF6\u7C7B\u578B": "resize",
          "\u6355\u83B7\u65F6\u95F4": "2026-09-04",
          "\u5904\u7406\u8017\u65F6": "220",
          "\u767B\u8BB0\u7F16\u53F7": "EVEN-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u7A97\u53E3\u7F29\u653E\u4E8B\u4EF6\u9700\u4F18\u5316"
        }
      ],
      "summary": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/dashboard",
          "\u91C7\u6837\u6B21\u6570": "150",
          "\u4E2D\u4F4D\u8017\u65F6": "3100",
          "\u767B\u8BB0\u7F16\u53F7": "SUMM-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u4EEA\u8868\u76D8\u805A\u5408150\u6B21\u91C7\u6837"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/products",
          "\u91C7\u6837\u6B21\u6570": "200",
          "\u4E2D\u4F4D\u8017\u65F6": "4500",
          "\u767B\u8BB0\u7F16\u53F7": "SUMM-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u5546\u54C1\u9875\u4E2D\u4F4D\u8017\u65F6\u504F\u9AD8"
        },
        {
          "id": 3,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/checkout",
          "\u91C7\u6837\u6B21\u6570": "80",
          "\u4E2D\u4F4D\u8017\u65F6": "5200",
          "\u767B\u8BB0\u7F16\u53F7": "SUMM-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u7ED3\u7B97\u9875\u91C7\u6837\u8F83\u5C11"
        },
        {
          "id": 4,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/search",
          "\u91C7\u6837\u6B21\u6570": "60",
          "\u4E2D\u4F4D\u8017\u65F6": "1800",
          "\u767B\u8BB0\u7F16\u53F7": "SUMM-0004",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u641C\u7D22\u9875\u6027\u80FD\u6700\u4F73"
        },
        {
          "id": 5,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/campaign/launch",
          "\u91C7\u6837\u6B21\u6570": "120",
          "\u4E2D\u4F4D\u8017\u65F6": "3400",
          "\u767B\u8BB0\u7F16\u53F7": "SUMM-0005",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "show-A",
          "\u9644\u6CE8": "\u6D3B\u52A8\u9875\u9996\u6B21\u6D4F\u89C8\u5668\u91C7\u6837\uFF0C\u5DF2\u5355\u72EC\u83B7\u6279"
        },
        {
          "id": 6,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u9875\u9762\u8DEF\u5F84": "/campaign/launch",
          "\u91C7\u6837\u6B21\u6570": "120",
          "\u4E2D\u4F4D\u8017\u65F6": "2600",
          "\u767B\u8BB0\u7F16\u53F7": "SUMM-0006",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "show-B",
          "\u9644\u6CE8": "\u540C\u8DEF\u5F84\u66F4\u5FEB\u7684\u590D\u6D4B\uFF0C\u5C1A\u672A\u72EC\u7ACB\u83B7\u6279"
        }
      ],
      "threshold": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6307\u6807\u540D\u79F0": "LCP",
          "\u9884\u8BBE\u9608\u503C": "2500",
          "\u8FBE\u6807\u5224\u5B9A": "\u672A\u8FBE\u6807",
          "\u767B\u8BB0\u7F16\u53F7": "THRE-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "LCP 3200ms\u672A\u8FBE2500ms\u6807\u51C6"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6307\u6807\u540D\u79F0": "FID",
          "\u9884\u8BBE\u9608\u503C": "100",
          "\u8FBE\u6807\u5224\u5B9A": "\u8FBE\u6807",
          "\u767B\u8BB0\u7F16\u53F7": "THRE-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "FID 45ms\u8FBE\u6807"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": true,
          "\u6307\u6807\u540D\u79F0": "TTFB",
          "\u9884\u8BBE\u9608\u503C": "800",
          "\u8FBE\u6807\u5224\u5B9A": "\u672A\u8FBE\u6807",
          "\u767B\u8BB0\u7F16\u53F7": "THRE-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "TTFB 850ms\u672A\u8FBE\u6807"
        },
        {
          "id": 4,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u6307\u6807\u540D\u79F0": "TTI",
          "\u9884\u8BBE\u9608\u503C": "3800",
          "\u8FBE\u6807\u5224\u5B9A": "\u672A\u8FBE\u6807",
          "\u767B\u8BB0\u7F16\u53F7": "THRE-0004",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "TTI 7500ms\u4E25\u91CD\u672A\u8FBE\u6807"
        }
      ],
      "export": [
        {
          "id": 1,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u62A5\u544A\u683C\u5F0F": "CSV",
          "\u8986\u76D6\u65E5\u671F": "2026-09-01",
          "\u751F\u6210\u65F6\u523B": "2026-09-01T18:30:00",
          "\u767B\u8BB0\u7F16\u53F7": "EXPO-0001",
          "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "\u65E5\u5EA6\u6027\u80FD\u6570\u636ECSV\u5BFC\u51FA"
        },
        {
          "id": 2,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u62A5\u544A\u683C\u5F0F": "JSON",
          "\u8986\u76D6\u65E5\u671F": "2026-09-01",
          "\u751F\u6210\u65F6\u523B": "2026-09-01T19:00:00",
          "\u767B\u8BB0\u7F16\u53F7": "EXPO-0002",
          "\u8D1F\u8D23\u4EBA": "\u674E\u654F",
          "\u751F\u6548\u7248\u672C": "v2.3.1",
          "\u9644\u6CE8": "JSON\u683C\u5F0F\u5B8C\u6574\u5BFC\u51FA"
        },
        {
          "id": 3,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u62A5\u544A\u683C\u5F0F": "PDF",
          "\u8986\u76D6\u65E5\u671F": "2026-09-02",
          "\u751F\u6210\u65F6\u523B": "2026-09-02T09:15:00",
          "\u767B\u8BB0\u7F16\u53F7": "EXPO-0003",
          "\u8D1F\u8D23\u4EBA": "\u8D75\u521A",
          "\u751F\u6548\u7248\u672C": "v2.3.0",
          "\u9644\u6CE8": "\u5468\u62A5PDF\u5F85\u786E\u8BA4"
        },
        {
          "id": 4,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u62A5\u544A\u683C\u5F0F": "Excel",
          "\u8986\u76D6\u65E5\u671F": "2026-09-03",
          "\u751F\u6210\u65F6\u523B": "2026-09-03T14:00:00",
          "\u767B\u8BB0\u7F16\u53F7": "EXPO-0004",
          "\u8D1F\u8D23\u4EBA": "\u9648\u6653",
          "\u751F\u6548\u7248\u672C": "v2.4.0",
          "\u9644\u6CE8": "\u5B63\u5EA6\u62A5\u544A\u8349\u7A3F"
        }
      ],
      "release-licenses": [
        {
          "id": 1,
          "licenseNo": "LIC-0001",
          "pagePath": "/campaign/launch",
          "summaryId": 5,
          "registrationNo": "SUMM-0005",
          "showVersion": "show-A",
          "status": "\u6709\u6548",
          "approvedAt": "2026-12-08T10:00:00",
          "approvedBy": "\u5468\u5C9A",
          "revokedAt": "",
          "revokedBy": "",
          "note": "\u6309\u539F\u6B21\u5BFC\u822A\u6279\u51C6 show-A\uFF0C\u540C\u8DEF\u5F84 show-B \u4E0D\u88AB\u672C\u8BB8\u53EF\u8986\u76D6"
        },
        {
          "id": 2,
          "licenseNo": "LIC-0002",
          "pagePath": "/dashboard",
          "summaryId": 1,
          "registrationNo": "SUMM-0001",
          "showVersion": "v2.3.1",
          "status": "\u5DF2\u64A4\u56DE",
          "approvedAt": "2026-12-01T09:20:00",
          "approvedBy": "\u5468\u5C9A",
          "revokedAt": "2026-12-05T16:40:00",
          "revokedBy": "\u5468\u5C9A",
          "note": "\u5BF9\u7167\u573A\u666F\uFF1A\u6279\u51C6\u540E\u64A4\u56DE\uFF0C\u5386\u53F2\u9886\u53D6\u8BB0\u5F55\u4ECD\u9700\u53EF\u6838\u67E5"
        }
      ],
      "release-claims": [
        {
          "id": 1,
          "claimNo": "CLM-0001",
          "pagePath": "/campaign/launch",
          "releaseRound": "2026\u5E7412\u6708\u53D1\u5E03",
          "requestedAt": "2026-12-10T09:00:00",
          "claimant": "\u53D1\u5E03\u4EBA\u9648\u660A",
          "status": "\u7B49\u5019\u4E2D",
          "licenseId": null,
          "summaryId": null,
          "fulfilledAt": "",
          "note": "\u53EA\u6309\u9875\u9762\u8DEF\u5F84\u7533\u8BF7\uFF0C\u672A\u9884\u9009 show-A / show-B",
          "snapshot": null
        },
        {
          "id": 2,
          "claimNo": "CLM-0002",
          "pagePath": "/dashboard",
          "releaseRound": "2026\u5E7411\u6708\u53D1\u5E03",
          "requestedAt": "2026-12-02T11:00:00",
          "claimant": "\u53D1\u5E03\u4EBA\u9648\u660A",
          "status": "\u5DF2\u9886\u53D6",
          "licenseId": 2,
          "summaryId": 1,
          "fulfilledAt": "2026-12-02T15:30:00",
          "note": "\u8BB8\u53EF\u64A4\u56DE\u524D\u5408\u6CD5\u9886\u53D6\u7684\u5386\u53F2\u6458\u8981",
          "snapshot": {
            "licenseNo": "LIC-0002",
            "licenseId": 2,
            "licenseStatusAtFulfillment": "\u6709\u6548",
            "summary": {
              "id": 1,
              "\u9875\u9762\u8DEF\u5F84": "/dashboard",
              "\u91C7\u6837\u6B21\u6570": "150",
              "\u4E2D\u4F4D\u8017\u65F6": "3100",
              "\u767B\u8BB0\u7F16\u53F7": "SUMM-0001",
              "\u751F\u6548\u7248\u672C": "v2.3.1",
              "\u8D1F\u8D23\u4EBA": "\u738B\u9E4F",
              "\u9644\u6CE8": "\u4EEA\u8868\u76D8\u805A\u5408150\u6B21\u91C7\u6837"
            }
          }
        }
      ]
    };
  }
});

// src/data/local-store.ts
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
function readStorage() {
  const fallback = clone(SEED_ROWS);
  if (typeof window === "undefined" || !window.localStorage) {
    return fallback;
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}
function allRows() {
  if (cache === null) {
    cache = readStorage();
  }
  return cache;
}
function listRows(key) {
  return allRows()[key] ?? [];
}
function saveRows(key, rows) {
  const next = { ...allRows(), [key]: rows };
  cache = next;
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
}
function storageKey() {
  return STORAGE_KEY;
}
var STORAGE_KEY, cache;
var init_local_store = __esm({
  "src/data/local-store.ts"() {
    "use strict";
    init_seed();
    STORAGE_KEY = "load-timeline:entries";
    cache = null;
  }
});

// src/domain/approval.ts
function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}
function padNo(value) {
  return String(value).padStart(4, "0");
}
function navigationOf(row) {
  return {
    pagePath: String(row["\u9875\u9762\u8DEF\u5F84"] ?? ""),
    registrationNo: String(row["\u767B\u8BB0\u7F16\u53F7"] ?? ""),
    showVersion: String(row["\u751F\u6548\u7248\u672C"] ?? ""),
    median: Number(row["\u4E2D\u4F4D\u8017\u65F6"]) || 0,
    samples: Number(row["\u91C7\u6837\u6B21\u6570"]) || 0
  };
}
function activeLicenseFor(licenses, summaryId) {
  return licenses.find((license) => license.summaryId === summaryId && license.status === "\u6709\u6548") ?? null;
}
function navigationCandidates(summaries2, licenses, pagePath) {
  const keyword = pagePath?.trim() ?? "";
  return summaries2.filter((row) => keyword === "" || String(row["\u9875\u9762\u8DEF\u5F84"] ?? "").includes(keyword)).map((row) => {
    const nav = navigationOf(row);
    const activeLicense = activeLicenseFor(licenses, Number(row.id));
    return { row, ...nav, activeLicense, claimable: activeLicense !== null };
  });
}
function publicReport(summaries2, licenses) {
  return navigationCandidates(summaries2, licenses).filter((candidate) => candidate.claimable);
}
function unapprovedNavigationCount(summaries2, licenses, pagePath) {
  return navigationCandidates(summaries2, licenses, pagePath).filter((candidate) => !candidate.claimable).length;
}
function unapprovedNavigations(summaries2, licenses, pagePath) {
  return navigationCandidates(summaries2, licenses, pagePath).filter((candidate) => !candidate.claimable);
}
function claimableLicensesForPath(licenses, pagePath) {
  return licenses.filter((license) => license.status === "\u6709\u6548" && license.pagePath === pagePath.trim());
}
function approveNavigation(input) {
  const row = input.summaries.find((item) => Number(item.id) === input.summaryId);
  if (!row) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8BE5\u6B21\u5BFC\u822A\u91C7\u6837\uFF0C\u65E0\u6CD5\u6279\u51C6" }, licenses: input.licenses };
  }
  if (activeLicenseFor(input.licenses, input.summaryId)) {
    return {
      result: { ok: false, message: "\u8BE5\u6B21\u5BFC\u822A\u5DF2\u5B58\u5728\u6709\u6548\u6279\u51C6\uFF0C\u4E0D\u80FD\u91CD\u590D\u53D1\u653E\u8BB8\u53EF" },
      licenses: input.licenses
    };
  }
  const nav = navigationOf(row);
  const id = nextId(input.licenses);
  const license = {
    id,
    licenseNo: `LIC-${padNo(id)}`,
    pagePath: nav.pagePath,
    summaryId: Number(row.id),
    registrationNo: nav.registrationNo,
    showVersion: nav.showVersion,
    status: "\u6709\u6548",
    approvedAt: input.now,
    approvedBy: input.approvedBy.trim() || "\u5BA1\u6279\u4EBA\u5458",
    revokedAt: "",
    revokedBy: "",
    note: input.note.trim()
  };
  return {
    result: { ok: true, message: `\u5DF2\u6309\u539F\u6B21\u5BFC\u822A ${nav.registrationNo}\uFF08${nav.showVersion}\uFF09\u53D1\u653E\u8BB8\u53EF ${license.licenseNo}` },
    licenses: [...input.licenses, license],
    license
  };
}
function revokeLicense(input) {
  const index = input.licenses.findIndex((item) => item.id === input.licenseId);
  if (index < 0) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u7B14\u53D1\u5E03\u8BB8\u53EF" }, licenses: input.licenses };
  }
  const target = input.licenses[index];
  if (target.status !== "\u6709\u6548") {
    return { result: { ok: false, message: `\u8BB8\u53EF ${target.licenseNo} \u5DF2\u64A4\u56DE\uFF0C\u4E0D\u80FD\u91CD\u590D\u64A4\u56DE` }, licenses: input.licenses };
  }
  const revoked = {
    ...target,
    status: "\u5DF2\u64A4\u56DE",
    revokedAt: input.now,
    revokedBy: input.revokedBy.trim() || "\u5BA1\u6279\u4EBA\u5458"
  };
  const next = [...input.licenses];
  next[index] = revoked;
  return {
    result: { ok: true, message: `\u8BB8\u53EF ${target.licenseNo}\uFF08${target.showVersion}\uFF09\u5DF2\u64A4\u56DE\uFF0C\u540C\u8DEF\u5F84\u5176\u5B83\u6279\u51C6\u4E0D\u53D7\u5F71\u54CD` },
    licenses: next
  };
}
function createClaim(input) {
  const pagePath = input.pagePath.trim();
  if (!pagePath.startsWith("/")) {
    return { result: { ok: false, message: "\u9875\u9762\u8DEF\u5F84\u5FC5\u987B\u4EE5\u300C/\u300D\u5F00\u5934" }, claims: input.claims };
  }
  if (!input.releaseRound.trim()) {
    return { result: { ok: false, message: "\u9700\u8981\u586B\u5199\u672C\u8F6E\u53D1\u5E03\u6807\u8BC6" }, claims: input.claims };
  }
  const id = nextId(input.claims);
  const claim = {
    id,
    claimNo: `CLM-${padNo(id)}`,
    pagePath,
    releaseRound: input.releaseRound.trim(),
    requestedAt: input.now,
    claimant: input.claimant.trim() || "\u53D1\u5E03\u9886\u53D6\u4EBA",
    status: "\u7B49\u5019\u4E2D",
    licenseId: null,
    summaryId: null,
    fulfilledAt: "",
    note: input.note.trim(),
    snapshot: null
  };
  return {
    result: { ok: true, message: `\u7533\u8BF7 ${claim.claimNo} \u5DF2\u767B\u8BB0\uFF0C\u7B49\u5019\u8BE5\u9875\u9762\u7684\u6709\u6548\u6279\u51C6\uFF0C\u7533\u8BF7\u672A\u9884\u9009\u4EFB\u4F55\u5BFC\u822A` },
    claims: [...input.claims, claim],
    claim
  };
}
function fulfillClaim(input) {
  const claim = input.claims.find((item) => item.id === input.claimId);
  if (!claim) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u4EFD\u9886\u53D6\u7533\u8BF7" }, claims: input.claims };
  }
  if (claim.status !== "\u7B49\u5019\u4E2D") {
    return { result: { ok: false, message: `\u7533\u8BF7 ${claim.claimNo} \u5DF2\u9886\u53D6\uFF0C\u4E0D\u80FD\u91CD\u590D\u9886\u53D6` }, claims: input.claims };
  }
  const license = input.licenses.find((item) => item.id === input.licenseId);
  if (!license) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u6240\u9009\u53D1\u5E03\u8BB8\u53EF" }, claims: input.claims };
  }
  if (license.status !== "\u6709\u6548") {
    return { result: { ok: false, message: `\u8BB8\u53EF ${license.licenseNo} \u5DF2\u64A4\u56DE\uFF0C\u4E0D\u80FD\u51ED\u5B83\u9886\u53D6` }, claims: input.claims };
  }
  if (license.pagePath !== claim.pagePath) {
    return {
      result: { ok: false, message: `\u8BB8\u53EF ${license.licenseNo} \u5C5E\u4E8E ${license.pagePath}\uFF0C\u4E0E\u7533\u8BF7\u8DEF\u5F84 ${claim.pagePath} \u4E0D\u4E00\u81F4` },
      claims: input.claims
    };
  }
  const row = input.summaries.find((item) => Number(item.id) === license.summaryId);
  if (!row) {
    return { result: { ok: false, message: "\u8BB8\u53EF\u6307\u5411\u7684\u539F\u6B21\u5BFC\u822A\u91C7\u6837\u5DF2\u4E0D\u5B58\u5728\uFF0C\u65E0\u6CD5\u9886\u53D6" }, claims: input.claims };
  }
  const snapshot = {
    licenseNo: license.licenseNo,
    licenseId: license.id,
    licenseStatusAtFulfillment: license.status,
    summary: {
      id: Number(row.id),
      \u9875\u9762\u8DEF\u5F84: String(row["\u9875\u9762\u8DEF\u5F84"] ?? ""),
      \u91C7\u6837\u6B21\u6570: String(row["\u91C7\u6837\u6B21\u6570"] ?? ""),
      \u4E2D\u4F4D\u8017\u65F6: String(row["\u4E2D\u4F4D\u8017\u65F6"] ?? ""),
      \u767B\u8BB0\u7F16\u53F7: String(row["\u767B\u8BB0\u7F16\u53F7"] ?? ""),
      \u751F\u6548\u7248\u672C: String(row["\u751F\u6548\u7248\u672C"] ?? ""),
      \u8D1F\u8D23\u4EBA: String(row["\u8D1F\u8D23\u4EBA"] ?? ""),
      \u9644\u6CE8: String(row["\u9644\u6CE8"] ?? "")
    }
  };
  const fulfilled2 = {
    ...claim,
    status: "\u5DF2\u9886\u53D6",
    licenseId: license.id,
    summaryId: license.summaryId,
    fulfilledAt: input.now,
    snapshot
  };
  return {
    result: {
      ok: true,
      message: `\u7533\u8BF7 ${claim.claimNo} \u5DF2\u9886\u53D6 ${license.licenseNo} \u5BF9\u5E94\u7684 ${snapshot.summary.\u767B\u8BB0\u7F16\u53F7}\uFF08${snapshot.summary.\u751F\u6548\u7248\u672C}\uFF09\uFF0C\u56DE\u6267\u4E0E\u539F\u6B21\u91C7\u6837\u5DF2\u7ED1\u5B9A`
    },
    claims: input.claims.map((item) => item.id === claim.id ? fulfilled2 : item),
    claim: fulfilled2
  };
}
function verifyClaimReceipt(claim, licenses, summaries2) {
  const base = {
    ok: false,
    message: "",
    claimNo: claim.claimNo,
    licenseNo: claim.snapshot?.licenseNo ?? "",
    currentLicenseStatus: "\u672A\u627E\u5230",
    contentMatchesReceipt: false,
    unapprovedNavigationCount: 1,
    historicalApproval: false
  };
  if (claim.status !== "\u5DF2\u9886\u53D6" || !claim.snapshot || claim.licenseId === null || claim.summaryId === null) {
    return { ...base, message: "\u7533\u8BF7\u5C1A\u672A\u9886\u53D6\uFF0C\u6CA1\u6709\u53EF\u6838\u9A8C\u7684\u8BB8\u53EF\u56DE\u6267" };
  }
  const license = licenses.find((item) => item.id === claim.licenseId);
  const currentStatus = license ? license.status : "\u672A\u627E\u5230";
  const row = summaries2.find((item) => Number(item.id) === claim.summaryId);
  const contentMatchesReceipt = !!row && SNAPSHOT_FIELDS.every((field) => String(row[field] ?? "") === claim.snapshot.summary[field]) && Number(row.id) === claim.snapshot.summary.id;
  const approvedAtFulfillment = claim.snapshot.licenseStatusAtFulfillment === "\u6709\u6548";
  const unapprovedNavigationCount2 = approvedAtFulfillment ? 0 : 1;
  const historicalApproval = approvedAtFulfillment && currentStatus !== "\u6709\u6548";
  const ok = contentMatchesReceipt && approvedAtFulfillment;
  let message;
  if (!contentMatchesReceipt) {
    message = "\u4E0B\u8F7D\u5185\u5BB9\u4E0E\u8BB8\u53EF\u56DE\u6267\u6307\u5411\u7684\u539F\u6B21\u91C7\u6837\u4E0D\u4E00\u81F4\uFF0C\u5DF2\u62E6\u622A";
  } else if (currentStatus === "\u6709\u6548") {
    message = `\u56DE\u6267 ${claim.snapshot.licenseNo} \u5F53\u524D\u4ECD\u6709\u6548\uFF0C\u4E0B\u8F7D\u5185\u5BB9\u4E0E\u539F\u6B21\u91C7\u6837 ${claim.snapshot.summary.\u767B\u8BB0\u7F16\u53F7} \u5BF9\u5F97\u4E0A`;
  } else if (historicalApproval) {
    message = `\u8BB8\u53EF ${claim.snapshot.licenseNo} \u73B0\u5DF2${currentStatus}\uFF0C\u4F46\u9886\u53D6\u5F53\u65F6\u6709\u6548\uFF1B\u5386\u53F2\u6279\u51C6\u4E0E\u539F\u6B21\u91C7\u6837 ${claim.snapshot.summary.\u767B\u8BB0\u7F16\u53F7} \u4ECD\u53EF\u6838\u67E5\uFF0C\u4E0B\u8F7D\u4E0D\u4F1A\u5173\u8054\u5230\u5176\u5B83\u5BFC\u822A`;
  } else {
    message = `\u8BB8\u53EF ${claim.snapshot.licenseNo} \u5728\u9886\u53D6\u65F6\u5373\u975E\u6709\u6548\u72B6\u6001\uFF0C\u8BE5\u56DE\u6267\u4E0D\u80FD\u4F5C\u4E3A\u6279\u51C6\u7ED3\u679C`;
  }
  return {
    ok,
    message,
    claimNo: claim.claimNo,
    licenseNo: claim.snapshot.licenseNo,
    currentLicenseStatus: currentStatus,
    contentMatchesReceipt,
    unapprovedNavigationCount: unapprovedNavigationCount2,
    historicalApproval
  };
}
function buildClaimDownload(claim, licenses, summaries2, now) {
  const verification = verifyClaimReceipt(claim, licenses, summaries2);
  if (!verification.ok) {
    return { result: { ok: false, message: verification.message } };
  }
  const payload = {
    artifact: "\u9875\u9762\u6027\u80FD\u6458\u8981\u53D1\u5E03\u4E0B\u8F7D",
    downloadedAt: now,
    receipt: {
      claimNo: claim.claimNo,
      licenseNo: verification.licenseNo,
      licenseId: claim.licenseId,
      summaryId: claim.summaryId,
      releaseRound: claim.releaseRound,
      claimant: claim.claimant,
      requestedAt: claim.requestedAt,
      fulfilledAt: claim.fulfilledAt,
      licenseStatusAtFulfillment: claim.snapshot.licenseStatusAtFulfillment,
      currentLicenseStatus: verification.currentLicenseStatus,
      historicalApproval: verification.historicalApproval
    },
    content: claim.snapshot.summary,
    verification: {
      ok: verification.ok,
      message: verification.message,
      contentMatchesReceipt: verification.contentMatchesReceipt,
      currentLicenseStatus: verification.currentLicenseStatus,
      unapprovedNavigationCount: verification.unapprovedNavigationCount
    }
  };
  return {
    result: { ok: true, message: verification.message },
    download: {
      filename: `performance-summary-${claim.claimNo}-${claim.snapshot.summary.\u767B\u8BB0\u7F16\u53F7}.json`,
      content: `${JSON.stringify(payload, null, 2)}
`,
      verification
    }
  };
}
var SNAPSHOT_FIELDS;
var init_approval = __esm({
  "src/domain/approval.ts"() {
    "use strict";
    SNAPSHOT_FIELDS = ["\u9875\u9762\u8DEF\u5F84", "\u91C7\u6837\u6B21\u6570", "\u4E2D\u4F4D\u8017\u65F6", "\u767B\u8BB0\u7F16\u53F7", "\u751F\u6548\u7248\u672C", "\u8D1F\u8D23\u4EBA", "\u9644\u6CE8"];
  }
});

// src/api/approval-service.ts
var approval_service_exports = {};
__export(approval_service_exports, {
  CLAIM_STORE_KEY: () => CLAIM_STORE_KEY,
  LICENSE_STORE_KEY: () => LICENSE_STORE_KEY,
  SUMMARY_MODULE_KEY: () => SUMMARY_MODULE_KEY,
  approvalStats: () => approvalStats,
  approveSummary: () => approveSummary,
  candidatesForClaim: () => candidatesForClaim,
  countUnapproved: () => countUnapproved,
  downloadClaim: () => downloadClaim,
  fulfillClaimRequest: () => fulfillClaimRequest,
  listClaims: () => listClaims,
  listLicenses: () => listLicenses,
  listNavigationApprovals: () => listNavigationApprovals,
  listPublicReport: () => listPublicReport,
  listUnapprovedNavigations: () => listUnapprovedNavigations,
  removeReleaseStorage: () => removeReleaseStorage,
  resetReleaseStores: () => resetReleaseStores,
  revokeLicenseById: () => revokeLicenseById,
  submitClaim: () => submitClaim,
  verifyReceipt: () => verifyReceipt
});
function clone2(value) {
  return JSON.parse(JSON.stringify(value));
}
function readStore(storageKey2, seed) {
  if (typeof window === "undefined" || !window.localStorage) {
    return clone2(seed);
  }
  const raw = window.localStorage.getItem(storageKey2);
  if (!raw) {
    window.localStorage.setItem(storageKey2, JSON.stringify(seed));
    return clone2(seed);
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : clone2(seed);
  } catch {
    window.localStorage.setItem(storageKey2, JSON.stringify(seed));
    return clone2(seed);
  }
}
function writeStore(storageKey2, rows) {
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem(storageKey2, JSON.stringify(rows));
  }
}
function listLicenses() {
  if (licenseCache === null) {
    licenseCache = readStore(LICENSE_STORE_KEY, SEED_ROWS[LICENSE_STORE_KEY] ?? []);
  }
  return licenseCache;
}
function persistLicenses(licenses) {
  licenseCache = licenses;
  writeStore(LICENSE_STORE_KEY, licenses);
}
function listClaims() {
  if (claimCache === null) {
    claimCache = readStore(CLAIM_STORE_KEY, SEED_ROWS[CLAIM_STORE_KEY] ?? []);
  }
  return claimCache;
}
function persistClaims(claims) {
  claimCache = claims;
  writeStore(CLAIM_STORE_KEY, claims);
}
function resetReleaseStores() {
  licenseCache = null;
  claimCache = null;
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.removeItem(LICENSE_STORE_KEY);
    window.localStorage.removeItem(CLAIM_STORE_KEY);
  }
}
function summaries() {
  return listRows(SUMMARY_MODULE_KEY);
}
function nowIso() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function listNavigationApprovals(pagePath = "") {
  return navigationCandidates(summaries(), listLicenses(), pagePath);
}
function approveSummary(summaryId, approvedBy, note) {
  const outcome = approveNavigation({
    summaries: summaries(),
    licenses: listLicenses(),
    summaryId,
    approvedBy,
    note,
    now: nowIso()
  });
  if (outcome.result.ok) persistLicenses(outcome.licenses);
  return outcome.result;
}
function revokeLicenseById(licenseId, revokedBy) {
  const outcome = revokeLicense({ licenses: listLicenses(), licenseId, revokedBy, now: nowIso() });
  if (outcome.result.ok) persistLicenses(outcome.licenses);
  return outcome.result;
}
function listPublicReport() {
  return publicReport(summaries(), listLicenses());
}
function listUnapprovedNavigations(pagePath = "") {
  return unapprovedNavigations(summaries(), listLicenses(), pagePath);
}
function countUnapproved(pagePath) {
  return unapprovedNavigationCount(summaries(), listLicenses(), pagePath);
}
function submitClaim(pagePath, releaseRound, claimant, note) {
  const outcome = createClaim({
    claims: listClaims(),
    pagePath,
    releaseRound,
    claimant,
    note,
    now: nowIso()
  });
  if (outcome.result.ok) persistClaims(outcome.claims);
  return outcome.result;
}
function candidatesForClaim(claim) {
  return claimableLicensesForPath(listLicenses(), claim.pagePath);
}
function fulfillClaimRequest(claimId, licenseId) {
  const outcome = fulfillClaim({
    claims: listClaims(),
    licenses: listLicenses(),
    summaries: summaries(),
    claimId,
    licenseId,
    now: nowIso()
  });
  if (outcome.result.ok) persistClaims(outcome.claims);
  return outcome.result;
}
function verifyReceipt(claimId) {
  const claim = listClaims().find((item) => item.id === claimId);
  if (!claim) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u4EFD\u9886\u53D6\u7533\u8BF7" };
  return verifyClaimReceipt(claim, listLicenses(), summaries());
}
function downloadClaim(claimId) {
  const claim = listClaims().find((item) => item.id === claimId);
  if (!claim) return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u4EFD\u9886\u53D6\u7533\u8BF7" } };
  const outcome = buildClaimDownload(claim, listLicenses(), summaries(), nowIso());
  if (!outcome.result.ok || !outcome.download) return { result: outcome.result };
  const blob = new Blob([outcome.download.content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = outcome.download.filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  return { result: outcome.result };
}
function approvalStats() {
  const licenses = listLicenses();
  const claims = listClaims();
  const rows = summaries();
  return {
    navigationTotal: rows.length,
    approvedNavigation: rows.filter(
      (row) => licenses.some((license) => license.summaryId === Number(row.id) && license.status === "\u6709\u6548")
    ).length,
    activeLicense: licenses.filter((license) => license.status === "\u6709\u6548").length,
    revokedLicense: licenses.filter((license) => license.status === "\u5DF2\u64A4\u56DE").length,
    waitingClaim: claims.filter((claim) => claim.status === "\u7B49\u5019\u4E2D").length,
    fulfilledClaim: claims.filter((claim) => claim.status === "\u5DF2\u9886\u53D6").length,
    unapprovedNavigation: unapprovedNavigationCount(rows, licenses)
  };
}
function removeReleaseStorage() {
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.removeItem(LICENSE_STORE_KEY);
    window.localStorage.removeItem(CLAIM_STORE_KEY);
  }
  licenseCache = null;
  claimCache = null;
}
var LICENSE_STORE_KEY, CLAIM_STORE_KEY, SUMMARY_MODULE_KEY, licenseCache, claimCache;
var init_approval_service = __esm({
  "src/api/approval-service.ts"() {
    "use strict";
    init_seed();
    init_local_store();
    init_approval();
    LICENSE_STORE_KEY = "load-timeline:release-licenses";
    CLAIM_STORE_KEY = "load-timeline:release-claims";
    SUMMARY_MODULE_KEY = "summary";
    licenseCache = null;
    claimCache = null;
  }
});

// scripts/verify-store.ts
init_approval_service();
init_local_store();
var MemoryStorage = class {
  constructor() {
    this.map = /* @__PURE__ */ new Map();
  }
  getItem(key) {
    return this.map.has(key) ? this.map.get(key) : null;
  }
  setItem(key, value) {
    this.map.set(key, value);
  }
  removeItem(key) {
    this.map.delete(key);
  }
  clear() {
    this.map.clear();
  }
};
var storage = new MemoryStorage();
globalThis.window = { localStorage: storage };
globalThis.localStorage = storage;
globalThis.URL = { createObjectURL: () => "blob:test", revokeObjectURL: () => void 0 };
globalThis.Blob = class {
  constructor(parts, options) {
    this.parts = parts;
    this.options = options;
  }
};
globalThis.document = {
  createElement: () => ({ click() {
  }, set href(_v) {
  }, set download(_v) {
  } }),
  body: { appendChild() {
  }, removeChild() {
  } }
};
var failures = 0;
function check(name, condition, detail = "") {
  if (condition) {
    console.log(`PASS  ${name}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${name}${detail ? ` \u2014 ${detail}` : ""}`);
  }
}
var cleanSummaries = listRows("summary").filter((row) => {
  const r = row;
  return ["SUMM-0005", "SUMM-0006"].includes(String(r["\u767B\u8BB0\u7F16\u53F7"]));
});
saveRows("summary", cleanSummaries);
removeReleaseStorage();
var findId = (reg) => {
  const target = listRows("summary").find((r) => r["\u767B\u8BB0\u7F16\u53F7"] === reg);
  return Number(target.id);
};
var idA = findId("SUMM-0005");
var idB = findId("SUMM-0006");
check("\u521D\u59CB\u672A\u6279\u51C6\u5BFC\u822A\u6570\u4E3A 2", countUnapproved("/campaign/launch") === 2);
var r1 = approveSummary(idA, "\u5468\u5C9A", "\u7A97\u53E3\u4E00\u6279\u51C6 show-A");
check("\u7A97\u53E3\u4E00\u6279\u51C6 show-A \u6210\u529F\u5E76\u843D\u76D8", r1.ok, r1.message);
check("\u8BB8\u53EF\u5DF2\u5199\u5165 localStorage", storage.getItem("load-timeline:release-licenses") !== null);
check(
  "\u516C\u5F00\u62A5\u544A\u53EA\u542B show-A",
  listPublicReport().length === 1 && listPublicReport()[0].showVersion === "show-A"
);
var claimResult = submitClaim("/campaign/launch", "2026\u5E7412\u6708\u53D1\u5E03", "\u53D1\u5E03\u4EBA\u9648\u660A", "\u4E0D\u9884\u9009");
check("\u7533\u8BF7\u5DF2\u767B\u8BB0\u5E76\u843D\u76D8", claimResult.ok && storage.getItem("load-timeline:release-claims") !== null, claimResult.message);
var waitingClaim = listClaims().find((c) => c.status === "\u7B49\u5019\u4E2D");
check("\u7533\u8BF7\u65E0\u9884\u9009\u8BB8\u53EF", waitingClaim.licenseId === null && waitingClaim.summaryId === null);
var r2 = approveSummary(idB, "\u6797\u60A6", "\u7A97\u53E3\u4E8C\u72EC\u7ACB\u6279\u51C6 show-B");
check("\u7A97\u53E3\u4E8C\u72EC\u7ACB\u6279\u51C6 show-B \u6210\u529F", r2.ok, r2.message);
check(
  "\u4E24\u7B14\u6709\u6548\u8BB8\u53EF\u5E76\u5B58\u3001show-A \u4ECD\u6709\u6548",
  approvalStats().activeLicense === 2 && candidatesForClaim(waitingClaim).length === 2
);
var licenseA = candidatesForClaim(waitingClaim).find((l) => l.showVersion === "show-A");
var f1 = fulfillClaimRequest(waitingClaim.id, licenseA.id);
check("\u51ED show-A \u9886\u53D6\u6210\u529F\u5E76\u9489\u4F4F\u56DE\u6267", f1.ok, f1.message);
var fulfilled = listClaims().find((c) => c.id === waitingClaim.id);
check(
  "\u56DE\u6267\u7ED1\u5B9A\u7684\u662F show-A \u539F\u6B21\u91C7\u6837",
  fulfilled.snapshot.summary.\u767B\u8BB0\u7F16\u53F7 === "SUMM-0005" && fulfilled.snapshot.licenseNo === licenseA.licenseNo
);
var receiptBefore = verifyReceipt(fulfilled.id);
check(
  "\u4E0B\u8F7D\u524D\u56DE\u6267\u6838\u9A8C\u901A\u8FC7\u4E14\u672A\u6279\u51C6\u5BFC\u822A\u6570\u4E3A\u96F6",
  receiptBefore.ok && receiptBefore.unapprovedNavigationCount === 0 && receiptBefore.contentMatchesReceipt
);
var dl = downloadClaim(fulfilled.id);
check("\u6B63\u5F0F\u4E0B\u8F7D\u653E\u884C", dl.result.ok, dl.result.message);
var revokeResult = await Promise.resolve().then(() => (init_approval_service(), approval_service_exports)).then((m) => m.revokeLicenseById(licenseA.id, "\u5468\u5C9A"));
check("show-A \u8BB8\u53EF\u64A4\u56DE\u6210\u529F", revokeResult.ok, revokeResult.message);
check(
  "show-B \u8BB8\u53EF\u4E0D\u53D7\u64A4\u56DE\u5F71\u54CD\u4ECD\u6709\u6548",
  candidatesForClaim(waitingClaim).some((l) => l.showVersion === "show-B")
);
var licenseB = listNavigationApprovals("/campaign/launch").find((c) => c.showVersion === "show-B").activeLicense;
var revokeB = await Promise.resolve().then(() => (init_approval_service(), approval_service_exports)).then((m) => m.revokeLicenseById(licenseB.id, "\u5468\u5C9A"));
check("show-B \u8BB8\u53EF\u64A4\u56DE\u6210\u529F", revokeB.ok, revokeB.message);
check("\u5168\u90E8\u64A4\u56DE\u540E\u516C\u5F00\u62A5\u544A\u4E3A\u7A7A", listPublicReport().length === 0);
check("\u672A\u6279\u51C6\u6E05\u5355\u542B show-A \u4E0E show-B \u4E24\u6761", listUnapprovedNavigations("/campaign/launch").length === 2);
check(
  "\u7EDF\u8BA1\u4E2D\u672A\u6279\u51C6\u5BFC\u822A\u6570\u4E3A 2\u3001\u6709\u6548\u8BB8\u53EF\u4E3A 0",
  countUnapproved("/campaign/launch") === 2 && approvalStats().activeLicense === 0
);
var secondClaim = submitClaim("/campaign/launch", "2026\u5E7412\u6708\u53D1\u5E03", "\u53D1\u5E03\u4EBA\u9648\u660A", "");
var second = listClaims().find((c) => c.id !== waitingClaim.id && c.status === "\u7B49\u5019\u4E2D");
check("\u64A4\u56DE\u540E\u65B0\u7533\u8BF7\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u8BB8\u53EF", candidatesForClaim(second).length === 0);
var historicalReceipt = verifyReceipt(fulfilled.id);
check(
  "\u5386\u53F2\u56DE\u6267\u4ECD\u53EF\u6838\u67E5\u3001\u6807\u8BB0\u5386\u53F2\u6279\u51C6\u3001\u6765\u6E90\u4ECD\u662F show-A",
  historicalReceipt.ok && historicalReceipt.historicalApproval && historicalReceipt.currentLicenseStatus === "\u5DF2\u64A4\u56DE" && historicalReceipt.contentMatchesReceipt && historicalReceipt.unapprovedNavigationCount === 0,
  historicalReceipt.message
);
var historicalDownload = downloadClaim(fulfilled.id);
check("\u64A4\u56DE\u540E\u91CD\u65B0\u6253\u5F00\u7684\u5386\u53F2\u4E0B\u8F7D\u4ECD\u653E\u884C", historicalDownload.result.ok, historicalDownload.result.message);
var persistedClaims = JSON.parse(storage.getItem("load-timeline:release-claims"));
var persistedFulfilled = persistedClaims.find((c) => c.id === fulfilled.id);
check(
  "\u6301\u4E45\u5316\u56DE\u6267\u672A\u5173\u8054\u9519\u6765\u6E90\uFF08\u4ECD\u6307\u5411 show-A \u91C7\u6837 id\uFF09",
  persistedFulfilled.summaryId === idA && persistedFulfilled.snapshot.summary.\u751F\u6548\u7248\u672C === "show-A" && persistedFulfilled.snapshot.summary.\u767B\u8BB0\u7F16\u53F7 === "SUMM-0005"
);
check("\u4E1A\u52A1\u6A21\u5757\u6570\u636E\u4ECD\u5728\u539F\u5B58\u50A8\u952E", storage.getItem(storageKey()) !== null);
removeReleaseStorage();
check(
  "\u91CD\u7F6E\u540E\u5BA1\u6279\u5B58\u50A8\u952E\u5DF2\u6E05\u9664",
  storage.getItem("load-timeline:release-licenses") === null && storage.getItem("load-timeline:release-claims") === null
);
console.log(`
${failures === 0 ? "\u5B58\u50A8\u5C42\u96C6\u6210\u6D4B\u8BD5\u5168\u90E8\u901A\u8FC7" : `\u6709 ${failures} \u9879\u5931\u8D25`}`);
if (failures > 0) process.exitCode = 1;
