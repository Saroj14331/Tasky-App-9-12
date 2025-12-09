'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "76192e8746d92c5fbdb84c4ba7f6135c",
"version.json": "e88165f0f5b33d9108a360bbdb04c403",
"index.html": "624cbadbadd43d1637ec332cebc82e5c",
"/": "624cbadbadd43d1637ec332cebc82e5c",
"firebase-messaging-sw.js": "400779f984cd876443127713d69a2b50",
"main.dart.js": "608ee4547095a4bc60a420933c463543",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"favicon.png": "61de60ec9042097ccd127309f4517c60",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "2edc0c9157a1664caab162a24bed3fef",
"assets/AssetManifest.json": "15ffceb13af2fcc566483ec1efbfbc58",
"assets/NOTICES": "052ab186eeb01b456bda10af76b12008",
"assets/FontManifest.json": "4446e97d89f515debee85591016069dd",
"assets/AssetManifest.bin.json": "74739a0b37558de834e34519df16dedc",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "6e68730e972e7c04bacabb65658713cf",
"assets/fonts/MaterialIcons-Regular.otf": "0258e5580a3b0d0ed354ccc8e00eb12d",
"assets/assets/images/bg_header.png": "dbc6b0a1deb0db97271b9cb6a164b426",
"assets/assets/images/weekFree.png": "2706eb6834ad8bc30a5125e108df7203",
"assets/assets/images/login.png": "2edda487e3e13f7887237c0e5e134391",
"assets/assets/images/under_construction.png": "7da747afffb0832b76e43d2938890a53",
"assets/assets/images/dustbin.png": "66cc1db92499a1c913e271c66df3f0c8",
"assets/assets/images/ic_header.png": "cf954ab7473a423a29271cf652ae19a9",
"assets/assets/images/arrow_dwon.png": "0cb2334842292933f8c52e414965b673",
"assets/assets/images/somthing_wrong.png": "920e6f965408ba5339e0493ca4ec3ab5",
"assets/assets/images/header.png": "05e9288c9ff893bb74de1fbde24d1113",
"assets/assets/images/error.png": "1c19cd2b5d7d2cac3b015cefd154b0ce",
"assets/assets/images/bg_header_.png": "de37662872a03580eac081d4d9131655",
"assets/assets/images/bg_add_task.png": "c5d5b33b77dba570c91e03dedf2c746a",
"assets/assets/images/image.png": "e4657aeef2fba6e6f6f8e40a65c8276d",
"assets/assets/icons/notes.svg": "e277f172824f2686bd203936b7e6b491",
"assets/assets/icons/orange_circle.svg": "37a96530bdd0a929a6da07f5e191c5c8",
"assets/assets/icons/nowawave.svg": "73baa19267416679fab0d5d3b899a317",
"assets/assets/icons/persons.svg": "2fa040720d00a6757efc96b1a4248d51",
"assets/assets/icons/bg_calendar.svg": "6ee08dd043bbb25367a81f8caa4417e6",
"assets/assets/icons/person1.svg": "9121c608fe3ccdadd8cf5ba6b9d9ef0f",
"assets/assets/icons/add_time.svg": "91270b8240e4b7961465409ed19bee25",
"assets/assets/icons/incomplete.svg": "436864761717934e9bca229b0870d066",
"assets/assets/icons/add_tg.svg": "64d90be99f2de96bf6d6987eb510f50f",
"assets/assets/icons/orange_in_progress_circle.svg": "1018da5cfa11f1854ad17effd8271b50",
"assets/assets/icons/rectangle.svg": "5bf8a33b20c35b8f011cd32b99615355",
"assets/assets/icons/person.svg": "7e4a1883b20b1a7e9f797d3f5534d82a",
"assets/assets/icons/home.svg": "849332c259dcc9aa85c9efa9f8ea2432",
"assets/assets/icons/red_circle.svg": "0ce1a386eedc9e78f7e7a7e051bd1fc7",
"assets/assets/icons/green_circle.svg": "a72ec309c175d02079ac288f628c3d71",
"assets/assets/icons/logout.svg": "c4cacc621193d405d5ee8122f5316420",
"assets/assets/icons/pest_control.svg": "0dd5e61f6846f41b74264b23a6d1b6e0",
"assets/assets/icons/red_in_progress_circle.svg": "a8040360f0c1739d8b866e30dd7989e4",
"assets/assets/icons/auto_stories.svg": "2b82eecb7d59ab487a2d7ff87a309c26",
"assets/assets/icons/backgroud_yellow.svg": "a1b9c366508f06db378acfda06180e93",
"assets/assets/icons/visibility.svg": "c32f35db47cc0ae405d1c66bd74f1961",
"assets/assets/icons/share_icon.svg": "b79723117b33057216cd525f60d52240",
"assets/assets/icons/nifty_logo.svg": "5438f91f26629b1fd2b4bd9206cf98ce",
"assets/assets/icons/girlcap.svg": "9563e726b1b535e3d46bf89e32760695",
"assets/assets/icons/birthday-cake.png": "b6957314926bd6786e7e307d24eb66f5",
"assets/assets/icons/delete_icon.svg": "6d6217f9f0f17e5230807b50b27b7427",
"assets/assets/icons/add_blue_round.svg": "4acfaf23ada416402c09fbdcb3ee173b",
"assets/assets/icons/edit_icon.svg": "1e87f5972209f05623fc28e9d9151928",
"assets/assets/icons/add_task.svg": "a585458b9a80dd9f8ad4c87761334b71",
"assets/assets/icons/green_tick_round.svg": "29cc725fae71529db031f3dfdcd39b54",
"assets/assets/icons/timer_pause.svg": "1a9098483d417614987fdad91a62ad5c",
"assets/assets/icons/boycap.svg": "fe98673061c82c0cc4c03f9b9751a3b2",
"assets/assets/icons/calender.svg": "ecab2998bfc7361d97f23b583e24d72c",
"assets/assets/icons/sort_filter_icon.svg": "e5dd5131932383ec01c8aaea6c21b551",
"assets/assets/icons/minus_active.svg": "377f9fea138974807d7128580918bb8f",
"assets/assets/icons/nowawave_.svg": "73baa19267416679fab0d5d3b899a317",
"assets/assets/icons/edit_p.svg": "eba090e834f7d75229575900511caf71",
"assets/assets/icons/login.svg": "ad86fea6826588530a85a44531e279c1",
"assets/assets/icons/complete.svg": "e6103f76274a44f11d32474d7d443939",
"assets/assets/icons/content_paste1.svg": "110dd8b07777c5b58d1a928ea5458ed9",
"assets/assets/icons/meeting.svg": "68108b348dfa06ac3767ef5d0868d84e",
"assets/assets/icons/meetiing.svg": "acccf1f4e8f871e6043b6593505e0344",
"assets/assets/icons/add_bottom_nav.svg": "b8f342fed433daa682e8966c0b373520",
"assets/assets/icons/trophy.svg": "ca1bd8d67d7ff6b16d1b1e2e1bab293e",
"assets/assets/icons/p_icon.svg": "3607e6b4c638f54b0f3bfff631ced671",
"assets/assets/icons/bg_header.svg": "9cb564eafa9be897882bdf34e2c38bae",
"assets/assets/icons/lock_open.svg": "99c5dea42853baef89086ebf85b57e52",
"assets/assets/icons/delete_blue.svg": "2d2dfee5856dd839ebef7f0fd7b72a6d",
"assets/assets/icons/info.svg": "e251d8ee5f3bb37a46de2af6029edf0e",
"assets/assets/icons/rightCheck.svg": "698a35312941e2f38a7c812b5ca949f7",
"assets/assets/icons/task_shape.svg": "ece2cb6209488d4f3d504c4f63f06c52",
"assets/assets/icons/edit_blue.svg": "f6935f506274987c3052b83ab509c3cf",
"assets/assets/icons/add.svg": "b11687761889440dcdce3c18e6780eb5",
"assets/assets/icons/close.svg": "2d0a69e7f33d6a556960ee0367e209f8",
"assets/assets/icons/calander.svg": "dbc6659763f78e02d03ad469a7f057c9",
"assets/assets/icons/check_circle.svg": "65ca4a49f5c659b6e193e13f679bdcb3",
"assets/assets/icons/male_emp.png": "ab419e0f6c3a90ed5c4a01196b91031b",
"assets/assets/icons/unassign_task.svg": "da2e11b51d40d3c341037ee4d8d3ac4b",
"assets/assets/icons/contact_list_icon.svg": "36fe3abd4facf2d185e2787f7d4231bb",
"assets/assets/icons/report.svg": "e93f441b83366fd9c423dfcdded423eb",
"assets/assets/icons/play.svg": "bc9280886d7b1f0cc5305b785fbdb041",
"assets/assets/icons/cameraIcon.svg": "d6e9b005a3c84abdd6d0cc3c3fea0b60",
"assets/assets/icons/splash_tasky.svg": "8cb4ff2e3898877a227adb33946f414b",
"assets/assets/icons/assign_task.svg": "7197ec6180bb5354a43056e2e9726235",
"assets/assets/icons/selected_item.svg": "2981c0d59b7dd0e41e1b2136b2a19bdf",
"assets/assets/icons/RadioButtonOn.svg": "d283e962da9670764271bde565b343ad",
"assets/assets/icons/edit_pencil.svg": "a4ba42395901020b3a21520084166fc8",
"assets/assets/icons/Whatsapp.svg": "9c1e1aa26c960955e965e87ecd46af37",
"assets/assets/icons/Google.svg": "7215a0d2767f21aeae21c5113db02a59",
"assets/assets/icons/add_self_task.svg": "47c1a01d910d2eae3cd2108eb7fbcbcb",
"assets/assets/icons/visibility_off.svg": "b88acef395227b3b0b8b685d2b05240b",
"assets/assets/icons/edit.svg": "7ad9ada7fb86efb86f5ae8a31eef8fe5",
"assets/assets/icons/bug.svg": "69e7a5a1bccc654eb88ebec41eec10b6",
"assets/assets/icons/content_paste.svg": "c1f11dd77bd21497aaf8609b847a4d4a",
"assets/assets/icons/play_blue.svg": "f96f96311ab2222879c8560589726366",
"assets/assets/icons/three_right_arrow.svg": "08c4b49c8131fb8f2a4d24f55509d2c7",
"assets/assets/icons/female_emp.png": "a5cc7fee4fab1fd729e3be84158996a8",
"assets/assets/icons/calendar_icon.svg": "2afb2ee316109ea4232883b7912b0418",
"assets/assets/icons/analytics.svg": "8de4cb6d19417af01261e39d63c5c7f5",
"assets/assets/icons/delete.svg": "e038c341d23ecbdaa26879900c7b31b7",
"assets/assets/icons/add_project.svg": "2c5b938bedef2704cb3adb30a4e0c494",
"assets/assets/icons/call.svg": "a9988e42d5ebebb0ac852cda736499e7",
"assets/assets/icons/timer_play.svg": "47c2595549a9881be481939475231946",
"assets/assets/icons/bg_login.svg": "276a50d112da0176d618ec96e2792cdd",
"assets/assets/icons/RadioButton.svg": "31dafa08d7512c947806aaae4ddb0797",
"assets/assets/icons/ic_back.svg": "2f0cb1bf8d8f48ce0a7539bd47db1e23",
"assets/assets/icons/shape_task.svg": "aeadb6e59866263cd528e9e081268675",
"assets/assets/icons/artist.svg": "c101fc87e36dce558c44d0a57dde29dd",
"assets/assets/icons/value_filter_icon.svg": "4b5faea4d1730efbe5c7700a9baa5747",
"assets/assets/icons/sort.svg": "ffcdc8fdab76b945acc3f77abf034e91",
"assets/assets/icons/p4.svg": "281980675fc61d7b0c11573492522b77",
"assets/assets/icons/background_red.svg": "79e38a2618d2aa5258337522f4d1e008",
"assets/assets/icons/Rectangle%25201183.svg": "3e57e22bc4548b32c6a684e87e80650a",
"assets/assets/icons/login_screen_logo.svg": "dcbcd9b91bca5e4cab4a88ebaae6d832",
"assets/assets/icons/notifications.svg": "7b815be63e84aeb16437d08701a5ae80",
"assets/assets/icons/p5.svg": "11d7767c56cf9337cb4aefadd71b86f4",
"assets/assets/icons/add_member.svg": "e462051e5e3899391718a695b971bc4f",
"assets/assets/icons/p1.svg": "c80376fb4d82f8900bc254c332bf0d0d",
"assets/assets/icons/logo.svg": "f8f326497129954cc3337aff00a8f1b8",
"assets/assets/icons/pause.svg": "7d2063dcca00a3f9d913bf4527df735b",
"assets/assets/icons/employee.svg": "184a0deaf17a796998db634d1e3b6195",
"assets/assets/icons/header.svg": "9e8f511e1c593ff7c640d318ad6977b4",
"assets/assets/icons/radio_button_checked.svg": "b3b3c97217f2eb20ee4aa947e36ee23e",
"assets/assets/icons/p2.svg": "421fe095d6a78cedd900adfdfbd2236a",
"assets/assets/icons/minus.svg": "cddec3189498f7e52cf4e2b817a513c1",
"assets/assets/icons/ic_logout.svg": "6b23b11c841bc1dda2758ba9589445cb",
"assets/assets/icons/topbg.svg": "9daf437831c51e717b5d761851b208f7",
"assets/assets/icons/gray_circle.svg": "719d0f35a3eb44415d4785eb2f8ea268",
"assets/assets/icons/topIcon.svg": "2ca2a324b746ac284f3bd88dd6ea6afa",
"assets/assets/icons/p3.svg": "e1200fda8b90c607c370553e44d543f3",
"assets/assets/fonts/roboto_medium.ttf": "b2d307df606f23cb14e6483039e2b7fa",
"assets/assets/fonts/Poppins-Medium.ttf": "bf59c687bc6d3a70204d3944082c5cc0",
"assets/assets/fonts/roboto_bold.ttf": "9ece5b48963bbc96309220952cda38aa",
"assets/assets/fonts/Poppins-Regular.ttf": "093ee89be9ede30383f39a899c485a82",
"assets/assets/fonts/Poppins-Bold.ttf": "08c20a487911694291bd8c5de41315ad",
"assets/assets/fonts/roboto_regular.ttf": "f36638c2135b71e5a623dca52b611173",
"assets/assets/fonts/Poppins-SemiBold.ttf": "6f1520d107205975713ba09df778f93f",
"assets/assets/animations/live.json": "98a37941d455d7af2c44380aadae2a9c",
"assets/assets/animations/birthday.json": "502db19e9c212d0c6fdd9873de11280d",
"assets/assets/animations/no_data.json": "1f7b6d3d4fe474a1b024f813daf6db30",
"assets/assets/animations/no_internet.json": "63c7cfda61cf3145db7a58bd34e92dfc",
"assets/assets/animations/birthday_ballon.json": "af4eda7feb088a3b6f59d99bad4f409b",
"assets/assets/animations/no_data_white.json": "6a9c6c2a28ecd452873775c900637792",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b"};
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
