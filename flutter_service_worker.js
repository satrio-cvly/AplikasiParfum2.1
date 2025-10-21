'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "a8297d555dd34879e8e48e1cf12acefa",
".git/config": "124b3a9e7e8d49af7408ab105bf91888",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "3031c966004c8f6d6c0ab55214fd314b",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "6f3f131cfa674e27fbe1ca3405763a88",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "415d24541f4cc0aefb7f9d7eff2a3838",
".git/logs/refs/heads/main": "9b4d7d2e533f677e65b72b843c566628",
".git/logs/refs/remotes/origin/main": "b8e487422ea0d6eb4ceefb6ec4a0d37a",
".git/objects/01/cd21a6de8e3746894a177a12ded5790a5c9690": "d8830ef614cf0aae1f7c73fbfdca1ed4",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/09/76ad795c43565d1bda81feff0aa44d309af455": "313300a6d875a66a6f4f8f17f3be025e",
".git/objects/0f/5dfdd86376b99c91647ace1f1d5a6dfd6fd106": "0159be3b02e50d59a8d7fe131c1ecf5d",
".git/objects/1a/cd0afca0aa38193e9fe3c4be4f96b73dd0f3a4": "3269c8ce08170526a99b0c9805302540",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/22/5a5a5b3bb78973700018f8d761299be2e751de": "095e4236efb892659eefd3c48c0003d9",
".git/objects/25/029688fb082aad9db9daad835cdfd2f9dac68d": "0643f4cebf07f9a64cc2176ffd44c686",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/2a/4388c5de73ebf32cc537dd5aad7ddb97b52428": "f40db0ef33672b9ec57b80aff2bfe637",
".git/objects/2f/4395492abd11d72691aab8134f1458aad514a8": "76b62bca59eb763f465efe6b4a82b93e",
".git/objects/32/33fbb6d6b2baa50ce4425356bc05e99b93273f": "e3e480bd58085d92dcd2a8208c25c321",
".git/objects/33/e63670a2a0579b24a50f2ad18977601b8dfbbc": "ddfa551c9a6963974eb4dc580d39f21d",
".git/objects/3b/faebf2835ea368c8b54a8962acbc6e23149918": "fc0e2a6b3e2fb2367545f85c73a59f73",
".git/objects/41/a7c836dbf6fc8aedebd07476ec3a734f7d1bb1": "0e37309ae0f29aec76bddc52f3432331",
".git/objects/44/08f1890b545027885c005cc759e9c69a513087": "2740806d27dc6647d91722d41d7c2aa0",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/4c/60d719d4303044e1d9086c257e28c9446d160b": "8ebdcdec92a28df89e6d54c8fa940782",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/51/81cdc5a295257b1595418a2bac26003db01091": "1e757c8afe716d42b2948afb6a31fedf",
".git/objects/57/8f32949be34e41f7bdb5dd095f02e4381cad84": "02db846e0c89d1aafee3d438ff1097b7",
".git/objects/63/c84c38e4511f79a0344304a94f8f5abd9a772c": "5addf7709c120371eceb41d5557a68ea",
".git/objects/64/2fe288f8872fdf2ccf5e13a4766dcc005be3bf": "6aff81a9bac6cd0f98ad3630a7b0398e",
".git/objects/68/fb2c28a0eb6b155a5935fa63993b16da6b2398": "9f8a4b7066078abde79aa0a72fca7ce7",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/74/a368f0787614c1ba2cb674ee58800712fee3c8": "ad5b0c8bf6d67c0675e1ad65a526980f",
".git/objects/75/c46132e0ddcb2beccee360847c5735fe891838": "f7ebd7072cdbb3bfe61e921223b3fd98",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/7e/629ea1c2fd6933ce7065be68da065293e6ed9c": "32cb0f21ffbf079643b841478cbbcea3",
".git/objects/7e/cdf7c965c21bac2f141bbeb8bfbeba4081aa88": "f747c5f3c49c2ca047c822ecd5e7e85a",
".git/objects/7f/b2d7b12253209858ce0d9a902076fc135e2a05": "cf4197ca90f0371e6c413d5bbbcaf592",
".git/objects/7f/dc55f01e60a968cdf2b58048e19ff53be3d1f6": "2a49b779678b4a2b32584276e551524d",
".git/objects/80/9f69905b8b6be0f251c7d80d6561f2f2720e64": "9fa47c7b782c4b54f03b9ba85af5efd2",
".git/objects/84/a6d0737e44ee86c0f8c3524b3a972676e2ffd3": "99e97d8bcf0925183a7f82b7210d29db",
".git/objects/87/bfe0d8b903c740a28d24967d8f803de2547b53": "a73e274648da2d2d56bfb28db39e7ce6",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8c/cefd7db20aa81974668253dbcacf3749c6e82e": "ef831594342d3c5d2b25c4dfd79ca2fd",
".git/objects/90/245b51e13b2750ad9ae9e5e833b6b5807e0632": "743e544fc7aa6c0224bd2488844ca5b8",
".git/objects/91/738a132b1208122b5a94864c9d357f3cd25396": "4d33d160eccfb2aae10dac2f5ef256ad",
".git/objects/92/11ccc45b440501cc6781f613870cbf94040111": "b32fabbc03807cc7a7d7cf8693991a48",
".git/objects/95/1170913668fb06a150a72948cb9580ae51f5da": "fd5a88dca5cc4360402da36c30808b47",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/9b/25084f854972cee4b18f63209620ec829c2478": "d199fd1dc8c20230d7bc0f0822128821",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/9e/6e71ec1c4e0ab9701a77034d38d142016640be": "dd714cc36d72e9dea3f3a13efe80a24c",
".git/objects/a0/9ee23013efb48b6474abc7c8825ba234811c72": "0a026fcbd7019e03a85ae013865d6071",
".git/objects/a5/4946896d251e246c80fcc8ea92a6155734b7a7": "e97a835436b2efef3fb9817f5cb14d68",
".git/objects/a8/94cc1d52cfba0b6dee97c4cbdd6ff55307f99a": "63564919ea305107a8a50c1dd25b79eb",
".git/objects/ab/bc552424c968a5a6ece998b83f5d9990bf3bc0": "35946650c34364ffdde1c75100de7a50",
".git/objects/ad/9c71a35a12293a974e2d57c074a6dc4c8e2fc9": "450b6bcca4607cce19c5d80d208f0b90",
".git/objects/ae/9b92ceba72a7254a2650843de4a55e7bda4b0e": "00d37dc314bd753f1b24d0c06808b98b",
".git/objects/b1/bc9efd6da783118c1221ea296eeef3e35ec06b": "b1fecb11318c5a6862767ad23dc63780",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b7/8d14adc92f592ddea94719ef45744f9435efce": "78945014eae7e02384ba6bdae0c78317",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/c3/28fa523516c44658b87dc8391b79a406cda409": "1ef11b6c849d1fe6d832bc8abc7a06d5",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/cc/2991f76dbb890a5f993fab76c95d33e007c7d8": "a1da8cb857ed764323c6edb3e9358e24",
".git/objects/d0/47d011b0c775461a5ed2a520340c6cfefe5cd4": "52d9729d0e50e55352cd98f03a3597bd",
".git/objects/d3/8f10546bc138b292900fbf1e69df728a04400f": "02f8d4175135703fdc2e17aa9c4e75df",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/40f1ad7f8cb4710947a3b4d1f436c466f5e4be": "bc25cb976056d55ce9681876d8ef9cec",
".git/objects/d5/c6d1dafca133b0085eeeb943ee87b6e85585f0": "7b9e1339d6a973c82d489855c43a3e36",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/dd/8e066f4f9634ac07ca6fa2b941fff4edc5e213": "c48a9cfd37d2bce5034f7b9e6b1057da",
".git/objects/e2/34fcb1bf365b9f09f697338374076bc61d4555": "c8541100041059d1ca2e3c7f03cd29df",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/875bef2d48b9e038ada36b6135ccea17a5e64f": "9a03c6c1a3683f49e92bb75070fbbbb7",
".git/objects/ea/c32a17fa3852a187ec4f568df6f66ce645896b": "7cae829b9ee359db0d2d7b591c583377",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/ee/35b1872392db1c484d830f8b29292ef0e48169": "97de29860fd513984ed48a8d5cd99596",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/75c5f527a16ce30287a176781d7617c53bd2b1": "0901d34551a45316e9c3c55d6676a267",
".git/objects/fc/eef365e464cf58029f959fef44073a61c824a3": "a03191ff429a770f90ba730c4e9e2dcb",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/objects/ff/5398936503cfd8920dd9bdc362138727df1be6": "f04400d5b1ff6ce299e226637c1b2b91",
".git/objects/ff/a3d09c8c44a9ddfc6864f2e8d1065e6928251e": "0cee5a8686487e03374f7a2755940a6c",
".git/ORIG_HEAD": "1c5f8165c0d751519d53a314b61aa185",
".git/refs/heads/main": "c81dae1bc8b950e8f1f6b5bd557ab7fc",
".git/refs/remotes/origin/main": "c81dae1bc8b950e8f1f6b5bd557ab7fc",
"assets/AssetManifest.bin": "a5e6365e13c45ad2421ddc26f5a06ece",
"assets/AssetManifest.bin.json": "9002603fa3a4efb4f4dcf591348b7c79",
"assets/AssetManifest.json": "b4c2046c09e83837dec7e215562df364",
"assets/assets/baccarat.jpeg": "9a1dd7ca1b4c3a39d799d99eadc6f9dc",
"assets/assets/chanel.jpeg": "0f97ded612c221d0d9d9de09f42a3a58",
"assets/assets/creed.jpeg": "bca5641e85878e8bcf2c55799bb1ceb7",
"assets/assets/dior.jpeg": "752388597c7354816ceef8104f897b93",
"assets/assets/gucci.jpeg": "2d6d89a88efdf55ef09edc706f5b1078",
"assets/assets/jean_paul.jpeg": "b061fb30722c5e1fb89222a733bf279a",
"assets/assets/logo.jpg": "4be6ee1dd58e472dea229828309bb591",
"assets/assets/mykonos.jpeg": "b86dc1243d570dd0f7d9e5b69b7cb020",
"assets/assets/perfume.json": "1cce07d1fde423937e7d5d1c7e3a4dd2",
"assets/assets/tom_ford.jpeg": "8f5e70a9018abd614cb03412ee506878",
"assets/assets/versace.png": "674e50fb8df0b405d0d42c69e3df335a",
"assets/assets/ysl.jpeg": "66c192b3a8970f1b8a0234e35a478c73",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "b1eb099ad81281d127829d81bdd08c5b",
"assets/NOTICES": "6c0c1f33157cbfbde10a379e9cc73709",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "362243adc65a2cda7d12b697d6994cf3",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "fab9d4ba1d8a89d4699e5e30ed8328f3",
"/": "fab9d4ba1d8a89d4699e5e30ed8328f3",
"main.dart.js": "953fd9c2aa0c08922ba96a0366880c38",
"manifest.json": "fd091ea5bc8f3ccc10f74bd67179fb6a",
"version.json": "15235b5108d6a877ef74fe3317a96bf7"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
