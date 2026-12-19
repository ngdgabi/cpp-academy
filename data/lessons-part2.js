window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "cpp-28",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "JSON feldolgozás (`nlohmann::json` / `glaze`)",
      "en": "JSON Serialization (`nlohmann::json` & `glaze`)",
      "zh": "JSON 序列化（`nlohmann::json` 与 `glaze`）"
    },
    "summary": {
      "hu": "Típusos C++ struct ↔ JSON leképezés `std::optional` támogatással.",
      "en": "Typed C++ struct ↔ JSON round-trips with clean `std::nullopt` mapping.",
      "zh": "强类型 C++ 结构体与 JSON 互转，完美映射 `std::nullopt`。"
    },
    "agenticNote": {
      "hu": "A `glaze` C++23 reflektív JSON-könyvtár GB/s sebességgel parsolja a JSON-RPC MCP kereteket!",
      "en": "C++23 libraries like `glaze` and `simdjson` parse MCP JSON-RPC frames at GB/s throughput!",
      "zh": "现代 C++23 库（如 `glaze`、`simdjson`）能以 GB/s 级速度解析 MCP JSON-RPC 帧！"
    },
    "code": "#include <optional>\n#include <print>\n#include <string>\n\nstruct StationDto {\n    std::string name;\n    std::optional<int> temp_c;\n};\n\nstd::string to_json(const StationDto& s) {\n    std::string t = s.temp_c ? std::to_string(*s.temp_c) : \"null\";\n    return std::format(\"{{\\\"name\\\":\\\"{}\\\",\\\"temp_c\\\":{}}}\", s.name, t);\n}\n\nint main() {\n    std::println(\"{}\", to_json({\"Hill\", 0}));\n    std::println(\"{}\", to_json({\"Lake\", std::nullopt}));\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "mapping",
            "v": "nullopt -> JSON null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::nullopt` pontosan JSON `null`-ra, a `0` pedig JSON `0`-ra fordul.",
          "en": "`std::nullopt` encodes to JSON `null`, while `0` encodes cleanly to `0`.",
          "zh": "`std::nullopt` 映射为 JSON `null`，`0` 保持为 JSON `0`。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "Hill",
            "v": "{\"name\":\"Hill\",\"temp_c\":0}"
          }
        ],
        "out": [
          "{\"name\":\"Hill\",\"temp_c\":0}"
        ],
        "explain": {
          "hu": "Valós 0°C-os mérés sértetlenül megmarad.",
          "en": "Authentic 0°C reading serializes accurately.",
          "zh": "真实 0°C 读数完整保留。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "Lake",
            "v": "{\"name\":\"Lake\",\"temp_c\":null}"
          }
        ],
        "out": [
          "{\"name\":\"Hill\",\"temp_c\":0}",
          "{\"name\":\"Lake\",\"temp_c\":null}"
        ],
        "explain": {
          "hu": "Hiányzó adat JSON `null` marad a hálózaton is.",
          "en": "Missing data remains explicit JSON `null` over the wire.",
          "zh": "缺失数据在网络传输中依然显式保持 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan célszerű leképezni a `std::optional<int>` `std::nullopt` állapotát JSON-ban?",
        "en": "How should `std::optional<int>` holding `std::nullopt` be serialized in JSON?",
        "zh": "JSON 序列化时 `std::optional<int>` 的 `std::nullopt` 应如何表示？"
      },
      "opts": [
        {
          "hu": "JSON `null`-ként (vagy elhagyott kulcsként), SOHA ne `0`-ként!",
          "en": "As JSON `null` (or omitted key), NEVER as `0`!",
          "zh": "表示为 JSON `null`（或省略键），绝不能写成 `0`！"
        },
        {
          "hu": "`0`-ként",
          "en": "As `0`",
          "zh": "写成 `0`"
        },
        {
          "hu": "`-1`-ként",
          "en": "As `-1`",
          "zh": "写成 `-1`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a kliens és az AI ágens egyértelműen megkülönbözteti a hiányzó szenzort a fagyponttól.",
        "en": "Preserving `null` keeps missing readings distinct from `0°C` across services.",
        "zh": "保留 `null` 让跨服务与智能体清晰区分离线与零度。"
      }
    }
  },
  {
    "id": "cpp-29",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "C FFI & `extern \"C\"` határfelület",
      "en": "C ABI Interop (`extern \"C\"`) & Safe Wrappers",
      "zh": "C ABI 互操作 (`extern \"C\"`) 与安全 RAII 封装"
    },
    "summary": {
      "hu": "C könyvtárak (OpenSSL, SQLite, libcurl) becsomagolása `unique_ptr` custom deleterrel.",
      "en": "Wrap C handles (SQLite, libcurl, ggml) in `unique_ptr` custom deleters for leak-proof RAII.",
      "zh": "用带自定义删除器的 `unique_ptr` 安全封装 C 句柄（SQLite/libcurl/ggml）。"
    },
    "agenticNote": {
      "hu": "Minden C API fogantyút azonnal RAII `unique_ptr<Handle, Deleter>`-be zárj — egyetlen `free()` sem maradhat ki!",
      "en": "Wrap every C handle immediately in `unique_ptr<Handle, Deleter>` so cleanup is impossible to forget!",
      "zh": "将每个 C API 句柄立刻封装为带删除器的 `unique_ptr`，彻底杜绝漏调 `free()`！"
    },
    "code": "#include <memory>\n#include <print>\n\nstruct CResource { int id; };\nstruct Deleter { void operator()(CResource* p) const { std::println(\"freed id={}\", p->id); delete p; } };\n\nint main() {\n    std::unique_ptr<CResource, Deleter> handle{new CResource{7}};\n    std::println(\"using id={}\", handle->id);\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "Deleter",
            "v": "zero-size functor"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A statikus funktor deleter 0 többlet-bájtot ad a `unique_ptr`-hez!",
          "en": "A stateless deleter functor adds 0 bytes of size overhead to `unique_ptr`!",
          "zh": "无状态自定义删除器不增加任何内存开销！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "handle",
            "v": "id=7 (RAII owned)"
          }
        ],
        "out": [
          "using id=7"
        ],
        "explain": {
          "hu": "A C erőforrás normál C++ okosmutatóként használható.",
          "en": "The C resource behaves like an idiomatic C++ smart pointer.",
          "zh": "C 资源摇身一变为地道 C++ 智能指针。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "cleanup",
            "v": "freed id=7"
          }
        ],
        "out": [
          "using id=7",
          "freed id=7"
        ],
        "explain": {
          "hu": "Kilépéskor garantáltan meghívódik a C felszabadító függvény.",
          "en": "At scope exit, the C cleanup function runs automatically.",
          "zh": "离开作用域时自动触发 C 释放函数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan tedd kivételbiztossá egy C könyvtár `FILE*` vagy `sqlite3*` fogantyúját C++-ban?",
        "en": "How do you make a C `FILE*` or `sqlite3*` handle leak-proof in C++?",
        "zh": "如何在 C++ 中让 C 语言的 `FILE*` 或 `sqlite3*` 句柄永不泄漏？"
      },
      "opts": [
        {
          "hu": "RAII burkolóval vagy `std::unique_ptr<T, CustomDeleter>`-rel",
          "en": "Wrap it in RAII or `std::unique_ptr<T, CustomDeleter>`",
          "zh": "使用 RAII 封装或带自定义删除器的 `std::unique_ptr`"
        },
        {
          "hu": "Minden `return` elé kézzel bemásolod `fclose`-t",
          "en": "Manually paste `fclose` before every `return`",
          "zh": "在每个 `return` 前手动复制 `fclose`"
        },
        {
          "hu": "Globális tömbbe teszed",
          "en": "Store it in a global array",
          "zh": "放进全局数组"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A custom deleteres `unique_ptr` még kivételek esetén is 100%-osan felszabadít.",
        "en": "RAII custom deleters guarantee cleanup on every normal or exceptional exit.",
        "zh": "RAII 自定义删除器在正常和异常退出路径下均保证释放。"
      }
    }
  },
  {
    "id": "cpp-30",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "HTTP & REST szolgáltatás modern C++-ban",
      "en": "HTTP & REST Endpoints in Modern C++",
      "zh": "现代 C++ 构建低延迟 HTTP/REST 服务"
    },
    "summary": {
      "hu": "Ultra-alacsony késleltetésű REST route-ok (`cpp-httplib` / `Boost.Beast` / `Crow`).",
      "en": "Ultra-low-latency HTTP route handlers with strict payload bounds.",
      "zh": "带严格请求体限制的超低延迟 C++ HTTP 路由。"
    },
    "agenticNote": {
      "hu": "C++ HTTP szerverekben mindig állíts be maximális payload-méretet és olvasási timeoutot DoS ellen!",
      "en": "Always configure max payload size and read timeouts on C++ HTTP servers to guard against OOM/DoS!",
      "zh": "C++ HTTP 服务务必设置最大请求体与读超时，防范内存耗尽攻击！"
    },
    "code": "#include <print>\n#include <string>\n#include <string_view>\n\nstruct HttpResponse { int status; std::string body; };\n\nHttpResponse route(std::string_view path) {\n    if (path == \"/health\") return {200, \"{\\\"status\\\":\\\"ok\\\"}\"};\n    return {404, \"{\\\"error\\\":\\\"not_found\\\"}\"};\n}\n\nint main() {\n    auto r = route(\"/health\");\n    std::println(\"HTTP {} {}\", r.status, r.body);\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "route",
            "v": "pure testable handler"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A tiszta függvényként írt router CTest-ből socket nélkül tesztelhető.",
          "en": "Separating routing logic into pure functions makes CTest unit tests instantaneous.",
          "zh": "将路由抽离为纯函数后，CTest 无需起端口即可毫秒级单测。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "path",
            "v": "\"/health\" -> 200"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Strukturált JSON válasz és egzakt HTTP státuszkód.",
          "en": "Structured JSON body paired with explicit HTTP status code.",
          "zh": "返回清晰 HTTP 状态码与结构化 JSON。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "out",
            "v": "200 {\"status\":\"ok\"}"
          }
        ],
        "out": [
          "HTTP 200 {\"status\":\"ok\"}"
        ],
        "explain": {
          "hu": "Mikroszekundumos válaszidő külső VM nélkül.",
          "en": "Microsecond response latency with zero GC jitter.",
          "zh": "零 GC 抖动的微秒级服务响应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért választják C++-t magas frekvenciájú API és inference átjárókhoz?",
        "en": "Why choose C++ for high-throughput inference gateways and edge services?",
        "zh": "为什么高频推理网关与边缘服务常选用 C++？"
      },
      "opts": [
        {
          "hu": "Determinisztikus p99 késleltetés (nincs GC szünet), minimális memóriaigény és közvetlen SIMD/GPU elérés",
          "en": "Deterministic p99 latency (no GC pauses), tiny RAM footprint, and direct SIMD/GPU access",
          "zh": "确定性 p99 延迟（无 GC 停顿）、极低内存占用与直连 SIMD/GPU 算力"
        },
        {
          "hu": "Mert böngészőben fut fordítás nélkül",
          "en": "Runs uncompiled in browsers",
          "zh": "无需编译即可在浏览器运行"
        },
        {
          "hu": "Mert nincs típusrendszere",
          "en": "Has no static types",
          "zh": "没有静态类型"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A GC-mentes determinisztikus késleltetés kritikus valós idejű AI inference-nél.",
        "en": "Zero-GC predictable tail latency is critical for real-time AI inference.",
        "zh": "无 GC 的可预测尾延迟对实时 AI 推理至关重要。"
      }
    }
  },
  {
    "id": "cpp-31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Szám- és szövegparszolás kivétel nélkül (`std::from_chars`)",
      "en": "Allocation-Free Parsing (`std::from_chars`)",
      "zh": "零分配无异常数字解析 (`std::from_chars`)"
    },
    "summary": {
      "hu": "Locale-független, villámgyors számparszolás a lassú `std::stoi` helyett.",
      "en": "Locale-independent, exception-free numeric parsing replacing slow `std::stoi`.",
      "zh": "不受区域设置影响、零异常极速解析，全面取代慢速 `std::stoi`。"
    },
    "agenticNote": {
      "hu": "A `std::from_chars` 5–10x gyorsabb a `std::stoi`-nál és nem függ az OS locale beállítástól (pl. vessző vs pont)!",
      "en": "`std::from_chars` is 5–10x faster than `std::stoi` and immune to OS locale decimal bugs!",
      "zh": "`std::from_chars` 比 `std::stoi` 快 5–10 倍，且不受系统区域小数点设置影响！"
    },
    "code": "#include <charconv>\n#include <optional>\n#include <print>\n#include <string_view>\n\nstd::optional<int> parse_int(std::string_view sv) {\n    int val{};\n    auto [ptr, ec] = std::from_chars(sv.data(), sv.data() + sv.size(), val);\n    if (ec == std::errc{} && ptr == sv.data() + sv.size()) return val;\n    return std::nullopt;\n}\n\nint main() {\n    std::println(\"0 -> {}\", parse_int(\"0\").value_or(-99));\n    std::println(\"bad -> {}\", parse_int(\"12abc\").has_value());\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "from_chars",
            "v": "zero-alloc, no locale"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ptr == sv.data() + sv.size()` garantálja, hogy a teljes string szám volt (elutasítja a `\"12abc\"`-t!).",
          "en": "Checking `ptr == end` rejects trailing garbage like `\"12abc\"`!",
          "zh": "检查 `ptr == end` 严格拒绝 `\"12abc\"` 这类带尾部垃圾字符的输入！"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "parse('0')",
            "v": "optional(0)"
          }
        ],
        "out": [
          "0 -> 0"
        ],
        "explain": {
          "hu": "A `0` érvényes számként visszatér.",
          "en": "`\"0\"` parses cleanly to `0`.",
          "zh": "`\"0\"` 精确解析为 `0`。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "parse('12abc')",
            "v": "std::nullopt"
          }
        ],
        "out": [
          "0 -> 0",
          "bad -> false"
        ],
        "explain": {
          "hu": "Hibás bemenetnél kivétel nélkül `std::nullopt` tér vissza.",
          "en": "Malformed text returns `std::nullopt` without throwing.",
          "zh": "非法输入无异常地返回 `std::nullopt`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `ptr == sv.data() + sv.size()` ellenőrzés `std::from_chars` után?",
        "en": "Why check `ptr == sv.data() + sv.size()` after calling `std::from_chars`?",
        "zh": "调用 `std::from_chars` 后为何要校验 `ptr == sv.data() + sv.size()`？"
      },
      "opts": [
        {
          "hu": "Különben a `\"12abc\"` is sikeresnek tűnne `12` értékkel, figyelmen kívül hagyva a szemetet",
          "en": "Otherwise `\"12abc\"` would partially succeed as `12`, silently ignoring trailing garbage",
          "zh": "否则 `\"12abc\"` 会被部分解析为 `12` 而静默忽略尾随非法字符"
        },
        {
          "hu": "Különben memóriaszivárgás történik",
          "en": "Otherwise it leaks memory",
          "zh": "否则内存泄漏"
        },
        {
          "hu": "Csak negatív számoknál kell",
          "en": "Only needed for negatives",
          "zh": "仅负数需要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `from_chars` az első nem-számjegyig olvas; teljes egyezéshez ellenőrizd a végmutatót.",
        "en": "`from_chars` stops at the first non-digit; verify `ptr == end` for exact matches.",
        "zh": "`from_chars` 遇非数字即停，要求全串匹配时必须验证结束指针。"
      }
    }
  },
  {
    "id": "cpp-32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "SQLite3 C++ RAII & paraméterezett kötés",
      "en": "SQLite3 in C++ with RAII & Bindings",
      "zh": "C++ RAII 封装 SQLite3 与参数化绑定"
    },
    "summary": {
      "hu": "SQLi-mentes `sqlite3_bind_text` és automatikus `sqlite3_finalize` RAII destruktorral.",
      "en": "SQLi-safe `sqlite3_bind_text` paired with automatic `sqlite3_finalize` cleanup.",
      "zh": "防注入参数绑定搭配析构自动 `sqlite3_finalize` 清理。"
    },
    "agenticNote": {
      "hu": "Soha ne fűzz felhasználói vagy LLM szöveget SQL stringbe (`std::format`) — mindig `?` kötést használj!",
      "en": "Never build SQL with `std::format` on untrusted strings—always bind `?` parameters!",
      "zh": "切勿用 `std::format` 将外部文本拼进 SQL，必须使用 `?` 参数绑定！"
    },
    "code": "#include <print>\n#include <string_view>\n\nstruct BoundQuery {\n    std::string_view sql;\n    std::string_view param1;\n};\n\nint main() {\n    BoundQuery q{\"SELECT station, temp FROM readings WHERE station = ?\", \"Park\"};\n    std::println(\"SQL={} [?1={}]\", q.sql, q.param1);\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "sql",
            "v": "parameterized with ?"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az SQL sablon statikus `string_view`, az adat külön csatornán kötődik.",
          "en": "The SQL template is a static `string_view`; untrusted data binds separately.",
          "zh": "SQL 语句为静态常量，参数经独立通道绑定。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "param1",
            "v": "\"Park\""
          }
        ],
        "out": [
          "SQL=SELECT station, temp FROM readings WHERE station = ? [?1=Park]"
        ],
        "explain": {
          "hu": "A `sqlite3_stmt*`-et zárd `unique_ptr<sqlite3_stmt, Finalizer>`-be a teljes szivárgásmentességért.",
          "en": "Wrap `sqlite3_stmt*` in `unique_ptr<sqlite3_stmt, Finalizer>` for leak-free execution.",
          "zh": "将 `sqlite3_stmt*` 托管给自定义删除器的 `unique_ptr`，零泄漏。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "security",
            "v": "SQLi proof"
          }
        ],
        "out": [
          "SQL=SELECT station, temp FROM readings WHERE station = ? [?1=Park]"
        ],
        "explain": {
          "hu": "Gyors, beágyazott lokális adattár ágenseknek.",
          "en": "Fast, embedded local persistence for native agents.",
          "zh": "面向原生智能体的极速本地嵌入式存储。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `std::format(\"SELECT * FROM t WHERE k='{}'\", user)` SQL lekérdezéshez?",
        "en": "Why is `std::format(\"SELECT * FROM t WHERE k='{}'\", user)` dangerous for SQL?",
        "zh": "为什么用 `std::format` 拼接 SQL 极其危险？"
      },
      "opts": [
        {
          "hu": "SQL injekciót tesz lehetővé — mindig `?` paraméter-kötést (`sqlite3_bind_*`) használj",
          "en": "Enables SQL injection—always use `?` placeholders with `sqlite3_bind_*`",
          "zh": "会导致 SQL 注入漏洞——必须使用 `?` 与 `sqlite3_bind_*` 参数绑定"
        },
        {
          "hu": "Mert a `std::format` nem támogat aposztrófot",
          "en": "`std::format` forbids apostrophes",
          "zh": "`std::format` 不支持单引号"
        },
        {
          "hu": "Mert csak C++98-ban működik",
          "en": "C++98 only",
          "zh": "仅限 C++98"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A paraméterezett utasítás garantálja, hogy a bemenet soha ne módosíthassa a lekérdezés szerkezetét.",
        "en": "Bound parameters ensure untrusted text can never alter query structure.",
        "zh": "参数化绑定确保输入文本永不能篡改 SQL 语法结构。"
      }
    }
  },
  {
    "id": "cpp-33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Gördülő puffer (`std::deque`) & korlátos kontextus",
      "en": "Rolling Buffers (`std::deque`) & Bounded History",
      "zh": "滑动历史缓冲区 (`std::deque`) 与有界记忆"
    },
    "summary": {
      "hu": "O(1) beszúrás/törlés mindkét végén fix méretű ágens-emlékablakhoz.",
      "en": "O(1) push/pop at both ends for bounded agent conversation windows.",
      "zh": "双端 O(1) 操作，构建固定内存上限的智能体历史窗口。"
    },
    "agenticNote": {
      "hu": "A korlátos `std::deque` garantálja, hogy egy 24/7 futó C++ ágens memóriahasználata sose növekedjen végtelenre.",
      "en": "A capped `std::deque` keeps memory strictly bounded in 24/7 C++ agent daemons.",
      "zh": "有界 `std::deque` 确保 7×24 小时运行的 C++ 智能体守护进程内存恒定。"
    },
    "code": "#include <deque>\n#include <print>\n#include <string>\n\nint main() {\n    std::deque<std::string> win;\n    for (auto s : {\"plan\", \"read\", \"edit\", \"test\"}) {\n        if (win.size() == 3) win.pop_front();\n        win.emplace_back(s);\n    }\n    std::println(\"window size={} newest={}\", win.size(), win.back());\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "cap",
            "v": "max 3 entries"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `pop_front()` O(1) időben kidobja a legrégebbi elemet (ellentétben a `vector::erase(begin)` O(N)-jével).",
          "en": "`pop_front()` evicts the oldest entry in O(1), avoiding `vector::erase(begin)` O(N) shifts.",
          "zh": "`pop_front()` 以 O(1) 弹出最旧记录，避免 `vector` 头部删除的 O(N) 搬移。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "emplace_back",
            "v": "in-place construction"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `emplace_back` helyben konstruálja a stringet felesleges ideiglenes objektum nélkül.",
          "en": "`emplace_back` constructs in place with zero temporary copies.",
          "zh": "`emplace_back` 原地构造，避免临时对象拷贝。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "win",
            "v": "[\"read\",\"edit\",\"test\"]"
          }
        ],
        "out": [
          "window size=3 newest=test"
        ],
        "explain": {
          "hu": "Állandó, kiszámítható memórialábnyom.",
          "en": "Predictable, bounded memory footprint.",
          "zh": "恒定且可预测的内存占用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `std::deque` egy gördülő ablakhoz (FIFO), mint a `std::vector`?",
        "en": "Why is `std::deque` better than `std::vector` for a FIFO sliding window?",
        "zh": "为什么滑动窗口（FIFO）场景 `std::deque` 优于 `std::vector`？"
      },
      "opts": [
        {
          "hu": "A `pop_front()` O(1) idejű `deque`-ben, míg `vector`-ban O(N) eltolással jár",
          "en": "`pop_front()` is O(1) on `deque`, whereas erasing from the front of a `vector` is O(N)",
          "zh": "`deque` 头部弹出为 O(1)，而 `vector` 头部删除需要 O(N) 搬移元素"
        },
        {
          "hu": "A `vector` nem tárol stringet",
          "en": "`vector` cannot store strings",
          "zh": "`vector` 不能存字符串"
        },
        {
          "hu": "A `deque` automatikusan tömörít",
          "en": "`deque` auto-compresses",
          "zh": "`deque` 自动压缩"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindkét végén O(1) műveletek miatt a `deque` (vagy egy fix méretű ring buffer) ideális FIFO ablakokhoz.",
        "en": "O(1) push_back and pop_front make `deque` (or a ring buffer) ideal for sliding windows.",
        "zh": "双端 O(1) 操作使 `deque` 或环形缓冲成为滑动窗口首选。"
      }
    }
  },
  {
    "id": "cpp-34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Kivétel-biztonság & `noexcept` garanciák",
      "en": "Exception Safety & `noexcept` Move Guarantees",
      "zh": "异常安全与 `noexcept` 移动保证"
    },
    "summary": {
      "hu": "Miért jelöld `noexcept`-nek a move konstruktort (`std::vector` gyors átméretezéséhez).",
      "en": "Why marking move constructors `noexcept` lets `std::vector` move instead of copying on growth.",
      "zh": "为什么给移动构造函数标注 `noexcept` 能让 `std::vector` 扩容时使用移动而非拷贝。"
    },
    "agenticNote": {
      "hu": "Ha elfelejted a `noexcept`-et egy saját move konstruktoron, a `std::vector` erős kivételbiztonság miatt lassú másolásra vált!",
      "en": "Without `noexcept` on custom move constructors, `std::vector` falls back to slow copies during reallocation!",
      "zh": "若自定义移动构造漏写 `noexcept`，`std::vector` 为保强异常安全会退化为昂贵拷贝！"
    },
    "code": "#include <print>\n#include <type_traits>\n#include <vector>\n\nstruct TokenVec {\n    std::vector<float> data;\n    TokenVec(TokenVec&&) noexcept = default;\n};\n\nint main() {\n    std::println(\"nothrow move={}\", std::is_nothrow_move_constructible_v<TokenVec>);\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "noexcept",
            "v": "enables O(1) vector growth"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `noexcept = default` biztosítja a fordítónak és a `std::vector`-nak, hogy mozgatás közben nem dob kivételt.",
          "en": "`noexcept = default` proves moving cannot throw, unlocking fast `std::vector` reallocation.",
          "zh": "`noexcept = default` 向编译器与 `std::vector` 保证移动绝不抛异常。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "trait",
            "v": "static_assert-able"
          }
        ],
        "out": [
          "nothrow move=true"
        ],
        "explain": {
          "hu": "A `static_assert(std::is_nothrow_move_constructible_v<T>)` fordítási időben ellenőrzi!",
          "en": "`static_assert(std::is_nothrow_move_constructible_v<T>)` verifies it at compile time!",
          "zh": "用 `static_assert` 可在编译期锁定该性能不变量！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "safety",
            "v": "strong exception guarantee"
          }
        ],
        "out": [
          "nothrow move=true"
        ],
        "explain": {
          "hu": "Gyors és kivételbiztos C++ tárolókezelés.",
          "en": "Fast, exception-safe C++ container growth.",
          "zh": "兼顾高性能与强异常安全的容器扩容。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy osztály saját move konstruktora NEM `noexcept`, és egy `std::vector<T>` átméreteződik?",
        "en": "What happens when `std::vector<T>` reallocates if `T`'s custom move constructor is NOT `noexcept`?",
        "zh": "如果类 `T` 的移动构造函数未标 `noexcept`，`std::vector<T>` 扩容时会发生什么？"
      },
      "opts": [
        {
          "hu": "A `std::vector` az erős kivétel-garancia megőrzése érdekében lassú másolást használ mozgatás helyett",
          "en": "`std::vector` falls back to copying elements instead of moving to preserve strong exception safety",
          "zh": "`std::vector` 为维护强异常安全保证而退化为逐个拷贝元素"
        },
        {
          "hu": "A program azonnal összeomlik",
          "en": "Program crashes immediately",
          "zh": "程序立即崩溃"
        },
        {
          "hu": "Semmi, ugyanúgy mozgat",
          "en": "Nothing, it still moves",
          "zh": "毫无影响，照样移动"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért mindig írj `noexcept`-et a move műveletekre, vagy tartsd be a Rule of Zero-t!",
        "en": "Always mark custom move ops `noexcept`, or follow the Rule of Zero so the compiler does it for you!",
        "zh": "务必为自定义移动操作标注 `noexcept`，或遵循零法则由编译器自动推导！"
      }
    }
  },
  {
    "id": "cpp-35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`std::string` & UTF-8 biztonságos feldolgozás",
      "en": "Strings, Escaping & UTF-8 Care in C++",
      "zh": "C++ 字符串转义与 UTF-8 编码安全"
    },
    "summary": {
      "hu": "Raw string literálok (`R\"(...)\"`), JSON escape-elés és bájthossz-tudatosság.",
      "en": "Raw string literals `R\"(...)\"`, safe JSON escaping, and UTF-8 byte awareness.",
      "zh": "原始字符串字面量 `R\"(...)\"`、安全 JSON 转义与 UTF-8 字节认知。"
    },
    "agenticNote": {
      "hu": "A `R\"(...)\"` raw string literálok elkerülik a dupla backslash káoszt promptok és JSON sablonok beágyazásánál!",
      "en": "Raw string literals `R\"(...)\"` eliminate backslash hell when embedding prompts or JSON templates!",
      "zh": "原始字符串字面量 `R\"(...)\"` 在嵌入提示词与 JSON 模板时彻底告别反斜杠地狱！"
    },
    "code": "#include <print>\n#include <string_view>\n\nint main() {\n    constexpr std::string_view prompt = R\"({\n  \"role\": \"system\",\n  \"lang\": \"HU/EN/中文\"\n})\";\n    std::println(\"prompt bytes={}\", prompt.size());\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "literal",
            "v": "R\"(...)\" raw string"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A raw string belsejében az idézőjelek és sortörések escape-elés nélkül írhatók.",
          "en": "Quotes and newlines inside `R\"(...)\"` need zero escaping.",
          "zh": "`R\"(...)\"` 内的引号与换行无需任何转义。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "UTF-8",
            "v": "Chinese chars = 3B each"
          }
        ],
        "out": [
          "prompt bytes=49"
        ],
        "explain": {
          "hu": "A `.size()` UTF-8 bájtokat számol; csonkoláskor ügyelj a több-bájtos UTF-8 határokra!",
          "en": "`.size()` counts UTF-8 bytes; respect UTF-8 continuation-byte boundaries when truncating!",
          "zh": "`.size()` 返回 UTF-8 字节数，截断多语言文本时切勿切在多字节字符中间！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "allocs",
            "v": "0 (constexpr)"
          }
        ],
        "out": [
          "prompt bytes=49"
        ],
        "explain": {
          "hu": "A prompt közvetlenül a bináris read-only szegmenséből olvasódik.",
          "en": "Stored directly in the binary's read-only data segment.",
          "zh": "直接存于二进制只读数据段，零运行期分配。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire jó a C++ `R\"( ... )\"` raw string literál?",
        "en": "What is the purpose of C++ raw string literals `R\"( ... )\"`?",
        "zh": "C++ 原始字符串字面量 `R\"( ... )\"` 的用途是什么？"
      },
      "opts": [
        {
          "hu": "Escape-elés nélkül tartalmazhat idézőjeleket, regexeket, JSON-t és többsoros promptokat",
          "en": "Embeds quotes, regexes, JSON, and multi-line prompts without backslash escaping",
          "zh": "无需反斜杠转义即可直接编写引号、正则、JSON 与多行提示词"
        },
        {
          "hu": "Titkosítja a szöveget",
          "en": "Encrypts the text",
          "zh": "加密文本"
        },
        {
          "hu": "Csak ASCII karaktereket enged",
          "en": "ASCII only",
          "zh": "仅允许 ASCII"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Rendkívül olvashatóvá teszi a beágyazott JSON-RPC teszt-payloadokat és rendszerpromptokat.",
        "en": "Makes embedded JSON-RPC test fixtures and system prompts crystal clear.",
        "zh": "让嵌入式 JSON-RPC 测试样例与系统提示词极其清爽易读。"
      }
    }
  },
  {
    "id": "cpp-36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Exponenciális backoff & `stop_token`-tudatos várakozás",
      "en": "Cancellable Exponential Backoff in C++20/23",
      "zh": "支持 `stop_token` 取消的指数退避"
    },
    "summary": {
      "hu": "Megszakítható újrapróbálkozás felső időkorláttal és tiszta `std::expected` hibával.",
      "en": "Interruptible retries with capped exponential delays and explicit `std::expected` outcomes.",
      "zh": "带上限与 `std::expected` 结果的可中断指数退避。"
    },
    "agenticNote": {
      "hu": "Kliensoldali C++ ágenseknél a backoffot `condition_variable_any::wait_for(lock, st, delay)`-jel tedd azonnal megszakíthatóvá!",
      "en": "Make C++ backoff waits instantly cancelable via `condition_variable_any::wait_for` with `stop_token`!",
      "zh": "使用带 `stop_token` 的 `condition_variable_any::wait_for` 让退避等待随时可秒级取消！"
    },
    "code": "#include <algorithm>\n#include <print>\n\nconstexpr int backoff_ms(int attempt) {\n    return std::min(8000, 500 << attempt);\n}\n\nint main() {\n    for (int i = 0; i < 4; ++i)\n        std::println(\"attempt {} -> {}ms\", i, backoff_ms(i));\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "formula",
            "v": "min(8000, 500 * 2^attempt)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `500 << attempt` gyors biteltolással duplázza a késleltetést 8000ms-ig.",
          "en": "Bitshift doubling caps cleanly at 8000ms.",
          "zh": "位移倍增并将退避上限锁在 8000ms。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "curve",
            "v": "500 -> 1000 -> 2000 -> 4000"
          }
        ],
        "out": [
          "attempt 0 -> 500ms",
          "attempt 1 -> 1000ms",
          "attempt 2 -> 2000ms",
          "attempt 3 -> 4000ms"
        ],
        "explain": {
          "hu": "Produkcióban adj hozzá kis véletlen jittert (`std::mt19937`) a szinkronizált viharok ellen.",
          "en": "In production, add bounded jitter (`std::mt19937`) to avoid synchronized retry storms.",
          "zh": "生产中叠加 `std::mt19937` 随机抖动以防止惊群效应。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "constexpr",
            "v": "zero UB"
          }
        ],
        "out": [
          "attempt 0 -> 500ms",
          "attempt 1 -> 1000ms",
          "attempt 2 -> 2000ms",
          "attempt 3 -> 4000ms"
        ],
        "explain": {
          "hu": "Ügyelj arra, hogy `attempt` korlátozva legyen (pl. `<= 10`), hogy elkerüld a shift overflow UB-t!",
          "en": "Bound `attempt` (e.g., `<= 10`) so bit-shifting can never trigger signed overflow UB!",
          "zh": "务必限制 `attempt` 上限，避免位移溢出引发未定义行为！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen UB csapdára kell figyelni `500 << attempt` írásakor C++-ban?",
        "en": "What UB pitfall must be avoided when writing `500 << attempt` in C++?",
        "zh": "在 C++ 中写 `500 << attempt` 时必须警惕什么未定义行为陷阱？"
      },
      "opts": [
        {
          "hu": "Ha `attempt` túl nagy (>= 32 vagy túlcsordítja a signed `int`-et), undefined behavior történik — mindig korlátozd `attempt`-ot!",
          "en": "If `attempt` is >= bit-width or overflows signed `int`, it is UB—always cap `attempt`!",
          "zh": "若 `attempt` 超过位宽或导致有符号整数溢出将触发 UB——必须先限制 `attempt` 上限！"
        },
        {
          "hu": "Nem lehet `500`-at eltolni",
          "en": "Cannot shift `500`",
          "zh": "不能对 `500` 移位"
        },
        {
          "hu": "Csak `float`-tal működik",
          "en": "Works only on `float`",
          "zh": "仅支持 `float`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az UBSan (`-fsanitize=undefined`) azonnal elkapja a túl nagy biteltolást.",
        "en": "UBSan (`-fsanitize=undefined`) immediately catches shift-overflow bugs.",
        "zh": "UBSan 可立即捕获移位溢出漏洞。"
      }
    }
  },
  {
    "id": "cpp-37",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Helyi LLM Inference (`llama.cpp` / GGUF) C++-ban",
      "en": "Local LLM Inference (`llama.cpp` / GGUF) in C++",
      "zh": "用 C++ 驱动本地大模型推理（`llama.cpp` / GGUF）"
    },
    "summary": {
      "hu": "Miért C++ a lokális AI motorok nyelve: KV-cache, kvantált súlyok és nulla felhőköltség.",
      "en": "Why C++ powers local AI runtimes: KV-cache memory control, quantized weights, zero cloud cost.",
      "zh": "为何 C++ 是本地推理引擎的首选：精细掌控 KV-cache、量化权重与零云端成本。"
    },
    "agenticNote": {
      "hu": "A `llama.cpp` és `ggml` tiszta C/C++ könyvtárak — beágyazhatók közvetlenül egy offline C++ ágensbe!",
      "en": "`llama.cpp` and `ggml` embed directly into C++ agents for 100% offline private reasoning!",
      "zh": "`llama.cpp` 与 `ggml` 可直接嵌入 C++ 智能体，实现 100% 离线私有推理！"
    },
    "code": "#include <print>\n#include <string_view>\n\nstruct InferenceCfg {\n    std::string_view model_gguf;\n    int ctx_tokens;\n    int max_tokens;\n};\n\nint main() {\n    constexpr InferenceCfg cfg{\"qwen2.5-7b-q4_k_m.gguf\", 8192, 512};\n    std::println(\"model={} ctx={} budget={}\", cfg.model_gguf, cfg.ctx_tokens, cfg.max_tokens);\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "format",
            "v": "GGUF Q4_K_M quantized"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 4-bites kvantálás 4x kisebb RAM-ba sűríti a modellt minimális minőségvesztéssel.",
          "en": "4-bit GGUF quantization shrinks model RAM by ~4x while keeping high quality.",
          "zh": "4-bit GGUF 量化将模型内存压缩至约 1/4，同时保持高推理质量。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "ctx_tokens",
            "v": "8192 KV-cache"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A KV-cache előfoglalása determinisztikus RAM-lábnyomot ad futás közben.",
          "en": "Pre-sizing the KV-cache yields a fixed, predictable RAM envelope.",
          "zh": "预先分配 KV-cache 确保运行时内存占用完全可预测。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "ready",
            "v": "local private inference"
          }
        ],
        "out": [
          "model=qwen2.5-7b-q4_k_m.gguf ctx=8192 budget=512"
        ],
        "explain": {
          "hu": "Adatok nem hagyják el a gépet — ideális érzékeny vállalati kódbázisokhoz.",
          "en": "Zero data leaves the machine—ideal for air-gapped enterprise repos.",
          "zh": "数据零外泄，非常适合内网与企业级私有代码库。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a 4-bites GGUF kvantálás (`Q4_K_M`) fő előnye lokális C++ LLM inference-nél?",
        "en": "What is the main benefit of 4-bit GGUF quantization (`Q4_K_M`) for local C++ inference?",
        "zh": "在本地 C++ 大模型推理中，4-bit GGUF 量化（`Q4_K_M`）的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "Drámaian csökkenti a memóriaigényt és növeli a memória-sávszélességhez kötött token/mp sebességet",
          "en": "Cuts RAM footprint ~4x and boosts memory-bandwidth-bound tokens/sec significantly",
          "zh": "大幅降低约 4 倍内存占用，并显著提升受限于显存/内存带宽的生成速度"
        },
        {
          "hu": "Megszünteti a tokenizálást",
          "en": "Removes tokenization",
          "zh": "省去分词器"
        },
        {
          "hu": "Csak Pythonban működik",
          "en": "Python only",
          "zh": "仅限 Python"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az LLM dekódolás memória-sávszélesség korlátos: kevesebb bit/súly = gyorsabb token-generálás!",
        "en": "Autoregressive decoding is memory-bandwidth bound: fewer bytes per weight means faster tokens/s!",
        "zh": "自回归解码受限于内存带宽，单权重字节越少，每秒生成 token 越快！"
      }
    }
  },
  {
    "id": "cpp-38",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált kimenetek & Grammatika-kényszerítés (GBNF)",
      "en": "Structured Outputs & GBNF Grammar Constraints",
      "zh": "结构化输出与 GBNF 语法约束"
    },
    "summary": {
      "hu": "Token-szintű JSON séma-kényszerítés + `std::expected` C++ validátor.",
      "en": "Token-level GBNF JSON constraints paired with a C++ `std::expected` validator.",
      "zh": "采样层 GBNF 语法约束叠加 C++ `std::expected` 业务校验。"
    },
    "agenticNote": {
      "hu": "A `llama.cpp` GBNF grammatikái már a token-mintavételezésnél kizárják az érvénytelen JSON-t — 100%-os séma-megfelelés!",
      "en": "`llama.cpp` GBNF grammars mask invalid tokens during sampling for 100% guaranteed valid JSON!",
      "zh": "`llama.cpp` 的 GBNF 语法在采样阶段直接屏蔽非法 token，100% 保证合法 JSON！"
    },
    "code": "#include <expected>\n#include <print>\n#include <string>\n\nstruct Decision { std::string action; int score; };\n\nstd::expected<Decision, std::string> validate(Decision d) {\n    if (d.score < 0 || d.score > 100) return std::unexpected(\"score out of bounds\");\n    return d;\n}\n\nint main() {\n    auto ok = validate({\"approve\", 95});\n    if (ok) std::println(\"{} ({})\", ok->action, ok->score);\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "validator",
            "v": "std::expected<Decision, string>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Még GBNF mellett is validáljuk a domén-invariánsokat (`0 <= score <= 100`).",
          "en": "Even with GBNF syntax enforcement, always validate domain ranges (`0..100`).",
          "zh": "即使启用了 GBNF 语法约束，也应校验业务范围不变量。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "score",
            "v": "95 (valid)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Típusos, ellenőrzött döntés érkezik a C++ ágenshez.",
          "en": "Typed, verified decision flows into the agent controller.",
          "zh": "经过校验的强类型决策传入智能体控制器。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "out",
            "v": "approve (95)"
          }
        ],
        "out": [
          "approve (95)"
        ],
        "explain": {
          "hu": "Nulla JSON parszolási összeomlás produkcióban.",
          "en": "Zero JSON parsing crashes in production.",
          "zh": "生产环境零 JSON 解析崩溃。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan garantálja a GBNF grammatika a 100%-ban érvényes JSON kimenetet lokális LLM-nél?",
        "en": "How does a GBNF grammar guarantee 100% valid JSON from a local LLM?",
        "zh": "GBNF 语法如何在本地大模型中 100% 保证合法 JSON 输出？"
      },
      "opts": [
        {
          "hu": "Minden lépésben lenullázza a grammatikát megsértő következő tokenek valószínűségét mintavételezés előtt",
          "en": "Masks out logits of grammar-violating tokens before sampling every single token",
          "zh": "在每步采样前屏蔽所有违反语法规则的候选 token 概率"
        },
        {
          "hu": "Utólag törli a hibás válaszokat",
          "en": "Deletes bad answers afterward",
          "zh": "事后删除错误回答"
        },
        {
          "hu": "Átírja a C++ fordítót",
          "en": "Rewrites the C++ compiler",
          "zh": "重写 C++ 编译器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A constrained decoding teljesen megakadályozza a szintaktikai hibákat még kis 3B–7B modelleknél is.",
        "en": "Constrained decoding prevents syntax errors even on compact 3B–7B local models.",
        "zh": "受限解码让小型 3B–7B 本地模型也能 100% 输出合法结构化 JSON。"
      }
    }
  },
  {
    "id": "cpp-39",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Valós idejű token-streaming callbackkel & `stop_token`",
      "en": "Real-Time Token Streaming with Callbacks",
      "zh": "基于回调与 `stop_token` 的实时流式解码"
    },
    "summary": {
      "hu": "Alacsony késleltetésű token-kibocsátás azonnali megszakítási lehetőséggel.",
      "en": "Zero-allocation token callbacks supporting instant early cancellation.",
      "zh": "零额外分配的 token 回调流，支持随时秒级中止生成。"
    },
    "agenticNote": {
      "hu": "Ha a token-callback `false`-t ad vissza, a C++ inference ciklus azonnali kilépéssel spórolja meg a GPU/CPU ciklusokat!",
      "en": "Returning `false` from a token callback halts decoding immediately, saving GPU/CPU cycles!",
      "zh": "token 回调返回 `false` 即可在下一个循环立刻中止解码，节省算力！"
    },
    "code": "#include <print>\n#include <string_view>\n#include <vector>\n\ntemplate <typename OnToken>\nvoid stream_tokens(const std::vector<std::string_view>& toks, OnToken cb) {\n    for (auto t : toks) {\n        if (!cb(t)) break;\n    }\n}\n\nint main() {\n    stream_tokens({\"C++23 \", \"streams \", \"fast!\"}, [](std::string_view t) {\n        std::print(\"{}\", t);\n        return true;\n    });\n    std::println(\"\");\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "template",
            "v": "inlined zero-overhead callback"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A sablonos `OnToken` callback elkerüli a `std::function` heap-foglalását.",
          "en": "Templated `OnToken` inlines cleanly without `std::function` type-erasure overhead.",
          "zh": "模板回调直接内联，避免 `std::function` 的类型擦除开销。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "early_stop",
            "v": "cb(t) == false -> break"
          }
        ],
        "out": [
          "C++23 streams fast!"
        ],
        "explain": {
          "hu": "A `false` visszatérés azonnal megszakítja a generálást.",
          "en": "Returning `false` cleanly aborts generation mid-stream.",
          "zh": "返回 `false` 即可中途立即终止生成。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "latency",
            "v": "sub-millisecond per token"
          }
        ],
        "out": [
          "C++23 streams fast!"
        ],
        "explain": {
          "hu": "Kiváló minta `llama.cpp` és SSE proxy streaminghez.",
          "en": "Idiomatic pattern for `llama.cpp` and SSE streaming gateways.",
          "zh": "`llama.cpp` 与 SSE 流式网关的地道模式。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb egy `template <typename Fn>` callback a `std::function<bool(string_view)>`-nél szoros token-ciklusban?",
        "en": "Why is a `template <typename Fn>` callback faster than `std::function` in tight inner loops?",
        "zh": "在高频内层循环中，为何 `template <typename Fn>` 回调比 `std::function` 更快？"
      },
      "opts": [
        {
          "hu": "A fordító teljesen beágyazhatja (inline), elkerülve az indirekt hívást és az esetleges heap-foglalást",
          "en": "The compiler can inline it directly, avoiding indirect calls and potential heap allocation",
          "zh": "编译器可直接内联展开，消除间接调用与潜在堆分配"
        },
        {
          "hu": "Több szálat hoz létre",
          "en": "Spawns extra threads",
          "zh": "创建更多线程"
        },
        {
          "hu": "Kihagyja minden második tokent",
          "en": "Skips every second token",
          "zh": "跳过一半 token"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zero-overhead absztrakció: teljesítményben megegyezik a kézzel beírt kóddal.",
        "en": "Zero-overhead abstraction matching hand-inlined loop performance.",
        "zh": "真正的零开销抽象，性能等同手写内联循环。"
      }
    }
  },
  {
    "id": "cpp-40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 1: `std::array` és `std::span` állomások",
      "en": "Weather 1: `std::array` & `std::span` Stations",
      "zh": "气象实战 1：`std::array` 与 `std::span` 站点视图"
    },
    "summary": {
      "hu": "Fix méretű stack-tömb és másolásmentes szeletnézet a Weather Capstone-hoz.",
      "en": "Zero-heap stack arrays and non-owning `std::span` slices for the Weather Capstone.",
      "zh": "用栈上零堆分配数组与 `std::span` 开启气象报告综合项目。"
    },
    "agenticNote": {
      "hu": "Használj `std::array` + `std::span`-t C-stílusú tömbök helyett, mert megőrzi a méretet és nem degenerálódik nyers pointerré!",
      "en": "Prefer `std::array` + `std::span` over raw C arrays so array size never decays away!",
      "zh": "优先选用 `std::array` 与 `std::span`，避免 C 数组退化为丢失长度的裸指针！"
    },
    "code": "#include <array>\n#include <print>\n#include <span>\n#include <string_view>\n\nint main() {\n    constexpr std::array<std::string_view, 3> stations{\"Hill\", \"Park\", \"Lake\"};\n    auto first_two = std::span{stations}.first(2);\n    std::println(\"all={} subset_len={}\", stations.size(), first_two.size());\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "stations",
            "v": "std::array<string_view, 3>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nulla heap-allokáció: a teljes állomáslista a stacken / read-only memóriában él.",
          "en": "Zero heap allocations: the entire station roster lives on the stack.",
          "zh": "零堆分配，整个站点数组直接驻留于栈/只读区。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "first_two",
            "v": "span of 2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.first(2)` tiszta, kifejező szeletet ad másolás nélkül.",
          "en": "`.first(2)` builds a non-owning view of the first two elements.",
          "zh": "`.first(2)` 零拷贝切出前两个元素视图。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "out",
            "v": "all=3 subset_len=2"
          }
        ],
        "out": [
          "all=3 subset_len=2"
        ],
        "explain": {
          "hu": "Készen áll az állomásstruktúra a hőmérsékletek csatolására.",
          "en": "Ready to attach sensor readings next.",
          "zh": "准备就绪，下一步绑定温度读数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `std::array<T, N>` a nyers C `T arr[N]` tömbnél?",
        "en": "Why prefer `std::array<T, N>` over a raw C array `T arr[N]`?",
        "zh": "为什么现代 C++ 推荐 `std::array<T, N>` 替代原始 C 数组 `T arr[N]`？"
      },
      "opts": [
        {
          "hu": "Ismeri a `.size()`-ját, értékként adható át, nem degenerálódik pointerré és 0 többletköltségű",
          "en": "Knows its `.size()`, passes by value, never decays silently to a pointer, with zero overhead",
          "zh": "自带 `.size()`、支持值语义、不会隐式退化为裸指针，且零开销"
        },
        {
          "hu": "Dinamikusan átméretezhető",
          "en": "Resizes dynamically",
          "zh": "可动态扩容"
        },
        {
          "hu": "Heap-en foglal",
          "en": "Allocates on the heap",
          "zh": "在堆上分配"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::array` nulla futásidejű költséggel hozza a modern STL kompatibilitást.",
        "en": "`std::array` gives full STL ergonomics at exact C-array cost.",
        "zh": "`std::array` 以原生数组零开销换取完整 STL 生态体验。"
      }
    }
  },
  {
    "id": "cpp-41",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 2: `Station` struct és `const auto&` ciklus",
      "en": "Weather 2: `Station` Struct & Clean Iteration",
      "zh": "气象实战 2：`Station` 结构体与常量引用遍历"
    },
    "summary": {
      "hu": "Típusos szenzorrekordok és másolásmentes strukturált kötés.",
      "en": "Typed station records traversed with zero-copy structured bindings.",
      "zh": "强类型气象记录与零拷贝结构化绑定遍历。"
    },
    "agenticNote": {
      "hu": "A `const auto& [name, temp]` megőrzi a szigorú `const` helyességet és kizárja a felesleges string-másolást.",
      "en": "`const auto& [name, temp]` enforces const-correctness with zero string copies.",
      "zh": "`const auto& [name, temp]` 同时保证只读安全与零字符串拷贝。"
    },
    "code": "#include <print>\n#include <string>\n#include <vector>\n\nstruct Reading { std::string name; int temp; };\n\nint main() {\n    std::vector<Reading> batch{{\"Hill\", -7}, {\"Park\", -2}};\n    for (const auto& [name, temp] : batch)\n        std::println(\"{} -> {}C\", name, temp);\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "batch",
            "v": "2 Reading structs"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Aggregátum inicializálással tömören felépíthető a tesztadat.",
          "en": "Aggregate initialization constructs test fixtures concisely.",
          "zh": "聚合初始化简洁构造气象测试数据。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "binding",
            "v": "const auto& (zero copy)"
          }
        ],
        "out": [
          "Hill -> -7C"
        ],
        "explain": {
          "hu": "Nem másoljuk a `std::string`-eket iterációnként.",
          "en": "No `std::string` heap copies happen during iteration.",
          "zh": "遍历过程零字符串堆拷贝。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "done",
            "v": "2 rows printed"
          }
        ],
        "out": [
          "Hill -> -7C",
          "Park -> -2C"
        ],
        "explain": {
          "hu": "Mindkét aktív fagyos mérés tisztán kiíródik.",
          "en": "Both cold readings print cleanly.",
          "zh": "两条低温读数清晰输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a `const` szó a `for (const auto& r : batch)` ciklusban?",
        "en": "What does `const` enforce in `for (const auto& r : batch)`?",
        "zh": "`for (const auto& r : batch)` 中的 `const` 起到什么作用？"
      },
      "opts": [
        {
          "hu": "A ciklustörzs nem módosíthatja véletlenül az elemeket, miközben hivatkozással elkerüli a másolást",
          "en": "Prevents accidental mutation while binding by reference to avoid copies",
          "zh": "防止循环体意外修改元素，同时按引用绑定避免拷贝"
        },
        {
          "hu": "Lefagyasztja a vektort véglegesen",
          "en": "Freezes the vector forever",
          "zh": "永久冻结向量"
        },
        {
          "hu": "Másolatot készít minden elemről",
          "en": "Copies every element",
          "zh": "拷贝每个元素"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `const`-helyesség az egyik legfontosabb fordítási idejű biztonsági háló C++-ban.",
        "en": "Const-correctness is one of C++'s strongest compile-time safety guarantees.",
        "zh": "常量正确性是 C++ 最强的编译期安全护栏之一。"
      }
    }
  },
  {
    "id": "cpp-42",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 3: `std::optional<int>` (`std::nullopt` vs `0°C`)",
      "en": "Weather 3: `std::optional<int>` (`std::nullopt` vs `0°C`)",
      "zh": "气象实战 3：`std::optional<int>`（`std::nullopt` vs `0°C`）"
    },
    "summary": {
      "hu": "Miért tilos a `value_or(0)` aggregálás előtt, és hogyan őrzi meg az `optional` a `0°C`-t.",
      "en": "Why calling `.value_or(0)` before ranking corrupts cold snaps, and how `std::optional` prevents it.",
      "zh": "为何排名之前切忌调用 `.value_or(0)`，以及如何用 `std::optional` 精准保留 `0°C`。"
    },
    "agenticNote": {
      "hu": "Klasszikus AI-kód hiba C++-ban: `s.temp.value_or(0)` használata offline szenzoron! Szűrj `has_value()`-val előbb!",
      "en": "Classic LLM bug in C++: calling `s.temp.value_or(0)` on offline sensors! Always filter on `has_value()` first!",
      "zh": "C++ 智能体经典 bug：对离线传感器调用 `s.temp.value_or(0)`！务必先用 `has_value()` 过滤！"
    },
    "code": "#include <optional>\n#include <print>\n#include <string_view>\n\nstd::string describe(std::string_view name, std::optional<int> t) {\n    if (!t) return std::format(\"{}: OFFLINE\", name);\n    return std::format(\"{}: {}C\", name, *t);\n}\n\nint main() {\n    std::println(\"{}\", describe(\"Hill\", 0));\n    std::println(\"{}\", describe(\"Lake\", std::nullopt));\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "!t",
            "v": "checks has_value(), NOT *t == 0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::optional` bool-konverziója a jelenlétet (`has_value()`) vizsgálja — `optional(0)` értéke `true`!",
          "en": "`std::optional`'s `operator bool` checks presence (`has_value()`), so `optional(0)` is `true`!",
          "zh": "`std::optional` 的布尔转换判断的是有无值，因此 `optional(0)` 为 `true`！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "Hill",
            "v": "optional(0) -> Hill: 0C"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A 0°C-os hegyi állomás pontosan megjelenik.",
          "en": "Hill at `0°C` renders accurately.",
          "zh": "0°C 的山顶站精准显示。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "Lake",
            "v": "nullopt -> Lake: OFFLINE"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A kikapcsolt szenzor egyértelműen OFFLINE.",
          "en": "The offline Lake station clearly prints OFFLINE.",
          "zh": "离线湖畔站清晰标记为 OFFLINE。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az értéke az `if (opt)` feltételnek, ha `std::optional<int> opt = 0;`?",
        "en": "What does `if (opt)` evaluate to when `std::optional<int> opt = 0;`?",
        "zh": "当 `std::optional<int> opt = 0;` 时，`if (opt)` 的判定结果是什么？"
      },
      "opts": [
        {
          "hu": "`true` — mert `opt` tartalmaz egy értéket (a `0`-t), nem `std::nullopt`!",
          "en": "`true`—because `opt` holds a value (`0`), not `std::nullopt`!",
          "zh": "`true`——因为 `opt` 含有值（`0`），而非 `std::nullopt`！"
        },
        {
          "hu": "`false` — mert `0` hamis",
          "en": "`false`—because `0` is falsy",
          "zh": "`false`——因为 `0` 是假值"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::optional::operator bool()` kizárólag a `has_value()`-t adja vissza, így a `0` biztonságban van!",
        "en": "`std::optional::operator bool()` solely checks `has_value()`, keeping `0` completely safe!",
        "zh": "`std::optional::operator bool()` 只检测 `has_value()`，因此 `0` 绝不会被误判为空！"
      }
    }
  },
  {
    "id": "cpp-43",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 4: `Station` `const` metódusok",
      "en": "Weather 4: `Station` `const` Member Functions",
      "zh": "气象实战 4：`Station` 常量成员函数"
    },
    "summary": {
      "hu": "`[[nodiscard]]` és `const` tagfüggvények tiszta doménlogikához.",
      "en": "`[[nodiscard]]` and `const` member functions for crystal-clear domain invariants.",
      "zh": "使用 `[[nodiscard]]` 与 `const` 成员函数保护领域不变量。"
    },
    "agenticNote": {
      "hu": "A `[[nodiscard]]` attribútum fordítási figyelmeztetést ad, ha egy ágens elfelejti felhasználni a visszatérési értéket!",
      "en": "`[[nodiscard]]` makes the compiler warn if an agent forgets to inspect a return value!",
      "zh": "`[[nodiscard]]` 在智能体忘记使用关键返回值时触发编译警告！"
    },
    "code": "#include <optional>\n#include <print>\n#include <string>\n\nstruct Station {\n    std::string name;\n    std::optional<int> temp;\n    [[nodiscard]] bool online() const noexcept { return temp.has_value(); }\n};\n\nint main() {\n    const Station s{\"Park\", 0};\n    std::println(\"{} online={}\", s.name, s.online());\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "qualifiers",
            "v": "[[nodiscard]] const noexcept"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `const` minősítés lehetővé teszi, hogy `const Station`-ön is meghívjuk az `online()`-t.",
          "en": "The trailing `const` allows calling `online()` on `const Station` instances.",
          "zh": "尾部 `const` 允许在 `const Station` 只读实例上调用 `online()`。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "s.temp",
            "v": "optional(0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 0°C-os Park állomás online.",
          "en": "Park at `0°C` is online.",
          "zh": "0°C 的公园站在线。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "online()",
            "v": "true"
          }
        ],
        "out": [
          "Park online=true"
        ],
        "explain": {
          "hu": "Készen áll a `std::ranges::sort` rendezésre.",
          "en": "Ready for `std::ranges::sort` ranking.",
          "zh": "准备好进入 `std::ranges::sort` 排序。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `[[nodiscard]]` attribútum egy C++ függvényen?",
        "en": "What does the `[[nodiscard]]` attribute enforce on a C++ function?",
        "zh": "C++ 函数上的 `[[nodiscard]]` 属性起什么作用？"
      },
      "opts": [
        {
          "hu": "Figyelmeztetést (és `-Werror` mellett hibát) ad, ha a hívó figyelmen kívül hagyja a visszatérési értéket",
          "en": "Triggers a compiler warning (or error under `-Werror`) if the caller discards the return value",
          "zh": "若调用方忽略返回值则触发编译警告（`-Werror` 下直接报错）"
        },
        {
          "hu": "Megakadályozza a függvény törlését",
          "en": "Prevents deleting the function",
          "zh": "防止函数被删除"
        },
        {
          "hu": "Kikapcsolja a kivételeket",
          "en": "Disables exceptions",
          "zh": "关闭异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elengedhetetlen `std::expected`, `std::optional` és hibaellenőrző függvényeknél.",
        "en": "Essential on `std::expected`, `std::optional`, and validation functions.",
        "zh": "对于 `std::expected`、`std::optional` 及校验函数尤为关键。"
      }
    }
  },
  {
    "id": "cpp-44",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 5: Rendezés `std::ranges::sort` és projekciók",
      "en": "Weather 5: `std::ranges::sort` & Tie-Breaking",
      "zh": "气象实战 5：`std::ranges::sort` 与确定性平局处理"
    },
    "summary": {
      "hu": "Olvasható `std::ranges::sort` és `std::tuple` alapú determinisztikus döntetlen-feloldás.",
      "en": "Readable `std::ranges::sort` with deterministic tuple tie-breaking.",
      "zh": "简洁的 `std::ranges::sort` 与元组多键平局排序。"
    },
    "agenticNote": {
      "hu": "A `std::ranges::sort(v, cmp)` kiküszöböli a régi `v.begin(), v.end()` boilerplate-et és az eltérő konténer-iterátor bugokat.",
      "en": "`std::ranges::sort` removes legacy `.begin(), .end()` boilerplate and mismatched-iterator bugs.",
      "zh": "`std::ranges::sort` 消除旧式 `.begin(), .end()` 样板与错配迭代器隐患。"
    },
    "code": "#include <algorithm>\n#include <print>\n#include <string>\n#include <tuple>\n#include <vector>\n\nstruct Active { std::string name; int temp; };\n\nint main() {\n    std::vector<Active> v{{\"Park\", 18}, {\"Hill\", 18}, {\"Lake\", 12}};\n    std::ranges::sort(v, [](const Active& a, const Active& b) {\n        return std::tie(b.temp, a.name) < std::tie(a.temp, b.name);\n    });\n    std::println(\"Warmest: {} ({}C)\", v[0].name, v[0].temp);\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "algo",
            "v": "std::ranges::sort"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::tie` lexikografikusan hasonlítja össze előbb a csökkenő hőmérsékletet, majd a növekvő nevet.",
          "en": "`std::tie` compares descending temperature first, then ascending station name.",
          "zh": "`std::tie` 先按温度降序、再按名称升序执行词典序比较。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "tie-break",
            "v": "Hill beats Park at 18C"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szigorú gyenge rendezés (strict weak ordering) — sose használj `<=`-t komparátorban!",
          "en": "Strict weak ordering (`<`)—never use `<=` in a C++ sort comparator (UB)!",
          "zh": "严格弱序（`<`）——切勿在 C++ 排序比较器中使用 `<=`（会触发 UB）！"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "v[0]",
            "v": "Hill (18C)"
          }
        ],
        "out": [
          "Warmest: Hill (18C)"
        ],
        "explain": {
          "hu": "Determinisztikus, gyors O(N log N) rendezés.",
          "en": "Fast, deterministic O(N log N) ranking.",
          "zh": "高速且确定性的 O(N log N) 排序。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tilos `<=` (kisebb vagy egyenlő) operátort használni egy `std::ranges::sort` komparátorban?",
        "en": "Why is using `<=` inside a `std::ranges::sort` comparator a serious bug in C++?",
        "zh": "为什么在 `std::ranges::sort` 比较器中使用 `<=` 是严重缺陷？"
      },
      "opts": [
        {
          "hu": "Megsérti a strict weak ordering szabályt, ami memóriatúlindexelést és UB-t okozhat!",
          "en": "Violates strict weak ordering (`cmp(x, x)` must be `false`), risking out-of-bounds UB!",
          "zh": "违反严格弱序（`cmp(x, x)` 必须为 `false`），可能导致越界崩溃与未定义行为！"
        },
        {
          "hu": "Csak fordított sorrendet ad",
          "en": "Merely reverses the order",
          "zh": "只是反转顺序"
        },
        {
          "hu": "Lassítja a fordítást",
          "en": "Slows down compilation",
          "zh": "减慢编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egyenlő elemeknél a komparátornak MINDIG `false`-t kell visszaadnia (`<` vagy `>`).",
        "en": "For equal elements, comparators must always return `false` (use `<` or `>`).",
        "zh": "相等元素比较必须始终返回 `false`（请用 `<` 或 `>`）。"
      }
    }
  },
  {
    "id": "cpp-45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 6 (Capstone): Teljes Weather Report (`std::nullopt` vs 0°C)",
      "en": "Weather 6 (Capstone): Build the Weather Report",
      "zh": "气象实战 6（综合项目）：构建完整气象报告 (`std::nullopt` vs 0°C)"
    },
    "summary": {
      "hu": "Fagyhullám-, döntetlen- és áramszünet-biztos időjárás-jelentés idiomatikus C++23-ban.",
      "en": "Cold-snap-, tie-, and outage-safe Weather Report in idiomatic C++23.",
      "zh": "用现代 C++23 编写寒潮、平局与全离线安全的气象报告综合实战。"
    },
    "agenticNote": {
      "hu": "A `std::optional<Station>` nulla heap-foglalással és teljes típusbiztonsággal kezeli a `std::nullopt` esetet — teszteld az Arcade-ben!",
      "en": "`std::optional<Station>` handles `std::nullopt` outages on the stack with zero leaks—test it in the Weather Lab!",
      "zh": "`std::optional<Station>` 在栈上零泄漏处理全部离线状态——快去互动实验场实测！"
    },
    "code": "#include <optional>\n#include <print>\n#include <span>\n#include <string>\n#include <vector>\n\nstruct Station {\n    std::string name;\n    std::optional<int> temp;\n};\n\n[[nodiscard]] std::optional<Station> warmest(std::span<const Station> list) {\n    std::optional<Station> best;\n    for (const auto& s : list) {\n        if (!s.temp.has_value()) continue;\n        if (!best || *s.temp > *best->temp) best = s;\n    }\n    return best;\n}\n\nint main() {\n    std::vector<Station> readings{{\"Hill\", -7}, {\"Park\", -2}, {\"Lake\", std::nullopt}};\n    if (auto w = warmest(readings)) {\n        std::println(\"Warmest: {} ({}C)\", w->name, *w->temp);\n    } else {\n        std::println(\"No active sensors\");\n    }\n}",
    "steps": [
      {
        "line": 14,
        "state": [
          {
            "k": "skip",
            "v": "Lake (std::nullopt)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `!s.temp.has_value()` kiszűri az offline Lake állomást, miközben a `0°C` aktív marad.",
          "en": "`!s.temp.has_value()` skips offline Lake while preserving any `0°C` sensor.",
          "zh": "`!s.temp.has_value()` 跳过离线湖畔站，同时完整保留 `0°C` 站点。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "best",
            "v": "Park (-2C)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `!best` feltétel biztosítja, hogy negatív fagyhullámban is pontosan Park (−2°C) nyerjen!",
          "en": "`!best` seeds from the first online reading so Park (`-2°C`) wins accurately during cold snaps!",
          "zh": "`!best` 从首个在线站点初始化，寒潮中公园站（-2°C）准确胜出！"
        }
      },
      {
        "line": 23,
        "state": [
          {
            "k": "outage_safe",
            "v": "returns std::nullopt"
          }
        ],
        "out": [
          "Warmest: Park (-2C)"
        ],
        "explain": {
          "hu": "Teljes áramszünetnél `std::nullopt` tér vissza, UB és crash nélkül.",
          "en": "On total outage, `warmest` returns `std::nullopt` with zero UB.",
          "zh": "全离线时优雅返回 `std::nullopt`，零未定义行为。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért bukik el az a C++ Weather Report, amely `s.temp.value_or(0)`-t hív összehasonlítás előtt?",
        "en": "Why does calling `s.temp.value_or(0)` before comparing temperatures break the Weather Report?",
        "zh": "为什么在比较温度前调用 `s.temp.value_or(0)` 会破坏气象报告逻辑？"
      },
      "opts": [
        {
          "hu": "Fagyhullámban (−7°C, −2°C, `std::nullopt`) az offline Lake `0°C`-ként hamisan megnyerné a versenyt!",
          "en": "In a cold snap (−7°C, −2°C, `std::nullopt`), offline Lake becomes `0°C` and falsely wins!",
          "zh": "寒潮（-7°C, -2°C, `std::nullopt`）中离线湖畔站会变成 `0°C` 而误判为最暖！"
        },
        {
          "hu": "Mert a `value_or` nem fogad `0`-t",
          "en": "`value_or` rejects `0`",
          "zh": "`value_or` 不接受 `0`"
        },
        {
          "hu": "Mert fordítási hibát okoz",
          "en": "Causes a compile error",
          "zh": "导致编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::nullopt` hiányzó adat, sosem nulla fok. Mindig szűrj `has_value()`-val aggregálás előtt!",
        "en": "`std::nullopt` means absence, never zero degrees. Always filter `has_value()` before aggregating!",
        "zh": "`std::nullopt` 代表数据缺失而非零度，聚合前必须过滤！"
      }
    }
  },
  {
    "id": "cpp-46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct & Tool-Calling ágens ciklus C++23-ban",
      "en": "ReAct & Tool-Calling Agent Loop in C++23",
      "zh": "C++23 实现 ReAct 工具调用智能体循环"
    },
    "summary": {
      "hu": "Lépéskorlátos Reason → Act → Observe ciklus `std::expected` és engedélylistás eszközökkel.",
      "en": "Bounded Reason → Act → Observe loop with `std::expected` and an allowlisted tool registry.",
      "zh": "结合 `std::expected` 与白名单工具注册表的有界 ReAct 循环。"
    },
    "agenticNote": {
      "hu": "A `std::expected` + `max_steps` garantálja, hogy az offline C++ inference ágens sose akadjon végtelen ciklusba.",
      "en": "`std::expected` + `max_steps` ensures local C++ inference agents terminate cleanly.",
      "zh": "`std::expected` 与 `max_steps` 双重护栏保证本地推理智能体必然终止。"
    },
    "code": "#include <expected>\n#include <functional>\n#include <print>\n#include <string>\n#include <unordered_map>\n\nusing ToolFn = std::function<std::string(std::string_view)>;\n\nstd::expected<std::string, std::string> run_react(const std::unordered_map<std::string, ToolFn>& tools, int max_steps) {\n    for (int step = 1; step <= max_steps; ++step) {\n        auto it = tools.find(\"weather\");\n        if (it == tools.end()) return std::unexpected(\"tool not allowed\");\n        return std::format(\"[step {}] {}\", step, it->second(\"Budapest\"));\n    }\n    return std::unexpected(\"max steps reached\");\n}\n\nint main() {\n    std::unordered_map<std::string, ToolFn> reg{{\"weather\", [](std::string_view c){ return std::format(\"{}: -2C\", c); }}};\n    if (auto res = run_react(reg, 4)) std::println(\"{}\", *res);\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "lookup",
            "v": "tools.find('weather')"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindig `.find()`-dal ellenőrizzük az engedélylistát — ismeretlen eszköznél `std::unexpected` megy vissza.",
          "en": "`.find()` verifies the allowlist cleanly; unknown tools return `std::unexpected`.",
          "zh": "用 `.find()` 校验工具白名单，未注册工具立即返回 `std::unexpected`。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "step",
            "v": "1 / 4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `max_steps` felső korlátot szab a ciklusnak.",
          "en": "`max_steps` guarantees bounded execution.",
          "zh": "`max_steps` 强制限定最大迭代步数。"
        }
      },
      {
        "line": 19,
        "state": [
          {
            "k": "result",
            "v": "[step 1] Budapest: -2C"
          }
        ],
        "out": [
          "[step 1] Budapest: -2C"
        ],
        "explain": {
          "hu": "Villámgyors natív C++ ágens-mag.",
          "en": "Ultra-fast native C++ agent core.",
          "zh": "极速原生 C++ 智能体内核。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért `.find()`-dal keresünk a C++ `tools` map-ben `tools[name]` helyett?",
        "en": "Why look up tools with `tools.find(name)` instead of `tools[name]` in C++?",
        "zh": "为什么在 C++ 工具注册表中应使用 `tools.find(name)` 而非 `tools[name]`？"
      },
      "opts": [
        {
          "hu": "A `tools[name]` üres, hívhatatlan `ToolFn`-t szúrna be egy hallucinált eszköznévre, ami híváskor `bad_function_call`-t dobna!",
          "en": "`tools[name]` would insert an empty `ToolFn` for a hallucinated tool name, crashing on call!",
          "zh": "`tools[name]` 会为模型幻觉出的工具名插入空函数对象，调用时直接崩溃！"
        },
        {
          "hu": "Mert a `[]` nem működik stringgel",
          "en": "`[]` does not work on strings",
          "zh": "`[]` 不支持字符串"
        },
        {
          "hu": "Mert a `.find()` törli a map-et",
          "en": "`.find()` clears the map",
          "zh": "`.find()` 会清空 map"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `const` map + `.find()` egyszerre ad thread-safety-t és elutasítja a hallucinált tool neveket.",
        "en": "A `const` registry queried via `.find()` is thread-safe and rejects hallucinated tool names.",
        "zh": "`const` 注册表配合 `.find()` 既线程安全又严格拦截幻觉工具名。"
      }
    }
  },
  {
    "id": "cpp-47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP szerver építése C++23-ban (Stdio JSON-RPC)",
      "en": "Building an MCP Server in C++23 (Stdio JSON-RPC)",
      "zh": "用 C++23 构建 MCP 服务器（Stdio JSON-RPC）"
    },
    "summary": {
      "hu": "Mikroszekundumos indítású natív MCP szerver `stdin`/`stdout` keretekkel és `stderr` naplózással.",
      "en": "Microsecond cold-start native MCP server over `stdin`/`stdout` with `stderr` logs.",
      "zh": "微秒级冷启动原生 C++ MCP 服务器：`stdin`/`stdout` 走协议，日志走 `stderr`。"
    },
    "agenticNote": {
      "hu": "A `std::fflush(stdout)` fontos minden JSON-RPC válaszsor után, hogy a csővezeték (pipe) ne pufferelje a választ!",
      "en": "Always `std::fflush(stdout)` after emitting a JSON-RPC line so pipe buffering never stalls the MCP host!",
      "zh": "发送每条 JSON-RPC 响应后务必 `std::fflush(stdout)`，避免管道缓冲导致客户端卡死！"
    },
    "code": "#include <cstdio>\n#include <print>\n#include <string>\n#include <string_view>\n\nstd::string handle_rpc(std::string_view method) {\n    if (method == \"tools/list\") {\n        return R\"({\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}})\";\n    }\n    return R\"({\"jsonrpc\":\"2.0\",\"id\":1,\"error\":{\"code\":-32601,\"message\":\"Not found\"}})\";\n}\n\nint main() {\n    std::println(stderr, \"{{\\\"event\\\":\\\"mcp_ready\\\"}}\");\n    std::println(stdout, \"{}\", handle_rpc(\"tools/list\"));\n    std::fflush(stdout);\n}",
    "steps": [
      {
        "line": 13,
        "state": [
          {
            "k": "stderr",
            "v": "structured telemetry"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden diagnosztikai napló `stderr`-re kerül.",
          "en": "All diagnostic telemetry logs cleanly to `stderr`.",
          "zh": "全部诊断日志规范输出至 `stderr`。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "stdout",
            "v": "JSON-RPC 2.0 response"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"
        ],
        "explain": {
          "hu": "Tiszta, egyetlen soros JSON-RPC keret megy `stdout`-ra.",
          "en": "Pure single-line JSON-RPC frame written to `stdout`.",
          "zh": "向 `stdout` 输出单行纯净 JSON-RPC 帧。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "fflush",
            "v": "pipe flushed immediately"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"
        ],
        "explain": {
          "hu": "Pipe-on futva a C `stdout` alapból blokk-pufferelt — `fflush` nélkül a kliens örökre várna!",
          "en": "Over pipes, C `stdout` is block-buffered by default—without `fflush`, hosts hang waiting!",
          "zh": "在管道模式下 `stdout` 默认全缓冲，不 `fflush` 会导致宿主无限等待！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért akadhat meg egy C++ stdio MCP szerver, ha elfelejted a `std::fflush(stdout)` hívást?",
        "en": "Why can a C++ stdio MCP server hang its host if you omit `std::fflush(stdout)`?",
        "zh": "为什么 C++ stdio MCP 服务器漏掉 `std::fflush(stdout)` 会导致宿主挂起？"
      },
      "opts": [
        {
          "hu": "Pipe-ra irányítva a `stdout` alapból blokk-pufferelt, így a JSON-RPC sor a memóriában ragad",
          "en": "When connected to a pipe, `stdout` is block-buffered, trapping the JSON-RPC reply in memory",
          "zh": "重定向到管道时 `stdout` 默认全缓冲，导致 JSON-RPC 响应滞留在缓冲区中发不出去"
        },
        {
          "hu": "Mert a C++ nem támogatja a JSON-t",
          "en": "C++ cannot emit JSON",
          "zh": "C++ 不支持 JSON"
        },
        {
          "hu": "Mert az MCP UDP-t használ",
          "en": "MCP uses UDP",
          "zh": "MCP 使用 UDP"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden elküldött MCP üzenet után ürítsd a kimeneti puffert (`std::fflush(stdout)`).",
        "en": "Always flush `stdout` immediately after writing every MCP JSON-RPC frame.",
        "zh": "每写入一条 MCP JSON-RPC 帧后必须立刻刷新输出缓冲。"
      }
    }
  },
  {
    "id": "cpp-48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Többágenses `std::jthread` + `std::stop_source` & Budget",
      "en": "Multi-Agent `std::jthread` & Atomic Budget Guard",
      "zh": "多智能体 `std::jthread` 编排与原子预算熔断"
    },
    "summary": {
      "hu": "Párhuzamos munkaszálak közös `std::stop_source` leállítással és `std::atomic<int>` token-korláttal.",
      "en": "Parallel worker threads coordinated via shared `std::stop_source` and `std::atomic<int>` spend cap.",
      "zh": "借助共享 `std::stop_source` 与 `std::atomic<int>` 实现多智能体并行与预算熔断。"
    },
    "agenticNote": {
      "hu": "Ha bármelyik alágens átlépi a költségkeretet, a `stop.request_stop()` azonnal jelzi a leállást minden testvérszálnak!",
      "en": "When any subagent crosses the spend cap, `stop.request_stop()` halts every sibling thread cleanly!",
      "zh": "任一子智能体触发超支，调用 `stop.request_stop()` 即可通知全体兄弟线程优雅退出！"
    },
    "code": "#include <atomic>\n#include <print>\n#include <stop_token>\n#include <thread>\n\nint main() {\n    std::stop_source stop;\n    std::atomic<int> spent{0};\n    constexpr int limit = 1000;\n    auto run = [&](const char* role, std::stop_token st) {\n        if (st.stop_requested()) return;\n        if (spent.fetch_add(400) + 400 > limit) { stop.request_stop(); return; }\n        std::println(\"{}:ok\", role);\n    };\n    {\n        std::jthread a(run, \"research\", stop.get_token());\n        std::jthread b(run, \"audit\", stop.get_token());\n    }\n    std::println(\"total spent={}\", spent.load());\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "stop_source",
            "v": "shared swarm breaker"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen `std::stop_source` szétosztható tetszőleges számú `std::jthread`-nek.",
          "en": "One `std::stop_source` broadcasts cancellation to any number of `std::jthread` workers.",
          "zh": "单个 `std::stop_source` 可向任意数量 `std::jthread` 广播取消信号。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "atomic",
            "v": "spent <= 1000"
          }
        ],
        "out": [
          "research:ok",
          "audit:ok"
        ],
        "explain": {
          "hu": "A `fetch_add` lock-free módon követi a token-fogyasztást.",
          "en": "`fetch_add` tracks token spend lock-free across cores.",
          "zh": "`fetch_add` 在多核间无锁累加预算消耗。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "total",
            "v": "800 / 1000"
          }
        ],
        "out": [
          "research:ok",
          "audit:ok",
          "total spent=800"
        ],
        "explain": {
          "hu": "A belső blokk végén mindkét `jthread` RAII módon beváródik.",
          "en": "Exiting the inner scope RAII-joins both `jthread` workers automatically.",
          "zh": "离开内层作用域时两个 `jthread` 自动安全汇合。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan állítasz le egyszerre több párhuzamos `std::jthread` alágenst C++20/23-ban?",
        "en": "How do you cooperatively stop multiple parallel `std::jthread` subagents at once in C++20/23?",
        "zh": "在 C++20/23 中如何一次性协作取消多个并行 `std::jthread` 子智能体？"
      },
      "opts": [
        {
          "hu": "Egy megosztott `std::stop_source` `request_stop()` hívásával, amelynek `get_token()`-jét figyelik a szálak",
          "en": "Call `request_stop()` on a shared `std::stop_source` whose token every worker polls",
          "zh": "调用共享 `std::stop_source` 的 `request_stop()`，各工作线程轮询其 `stop_token`"
        },
        {
          "hu": "`std::terminate()` meghívásával",
          "en": "By calling `std::terminate()`",
          "zh": "调用 `std::terminate()`"
        },
        {
          "hu": "Globális `goto` ugrással",
          "en": "With a global `goto`",
          "zh": "使用全局 `goto`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::stop_source` tiszta, RAII-barát kooperatív megszakítást nyújt.",
        "en": "`std::stop_source` gives clean, RAII-safe cooperative cancellation across threads.",
        "zh": "`std::stop_source` 提供简洁、兼容 RAII 的跨线程协作取消。"
      }
    }
  },
  {
    "id": "cpp-49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Önjavító C++ ágensek: CMake + CTest + ASan/UBSan hurok",
      "en": "Compiler & Sanitizer Self-Healing C++ Agents",
      "zh": "编译器与消毒器闭环自愈智能体"
    },
    "summary": {
      "hu": "`-Wall -Wextra -Werror` + ASan/UBSan + CTest visszacsatolási hurok.",
      "en": "Self-healing loops powered by `-Wall -Wextra -Werror`, ASan/UBSan, and `ctest`.",
      "zh": "由严格编译警告、ASan/UBSan 与 `ctest` 驱动的 C++ 确定性自愈闭环。"
    },
    "agenticNote": {
      "hu": "Egy C++ ágens csak akkor zárhat le egy patch-et, ha mind a fordítás (`-Werror`), mind a `ctest` ASan+UBSan alatt 0-val tér vissza!",
      "en": "A C++ agent must never finish until `-Werror` build AND ASan/UBSan `ctest` both exit 0!",
      "zh": "在 `-Werror` 编译与 ASan/UBSan `ctest` 均返回 0 前，C++ 智能体绝不可宣称完成！"
    },
    "code": "#include <print>\n#include <string>\n\nstd::string heal_loop(int max_rounds) {\n    for (int r = 1; r <= max_rounds; ++r) {\n        std::string diag = (r == 1) ? \"ASan: heap-buffer-overflow at weather.cpp:17\" : \"\";\n        if (diag.empty()) return std::format(\"GREEN on round {} (CMake+ASan+CTest)\", r);\n        std::println(\"round {} repair -> {}\", r, diag);\n    }\n    return \"ESCALATE\";\n}\n\nint main() { std::println(\"{}\", heal_loop(3)); }",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "round 1",
            "v": "ASan caught buffer overflow"
          }
        ],
        "out": [
          "round 1 repair -> ASan: heap-buffer-overflow at weather.cpp:17"
        ],
        "explain": {
          "hu": "Az ASan pontos fájl- és sorszámmal buktatja le a memóriahibát az 1. körben.",
          "en": "ASan catches the memory bug on round 1 with exact file and line.",
          "zh": "第 1 轮 ASan 精确指出内存越界的文件与行号。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "round 2",
            "v": "ALL GREEN"
          }
        ],
        "out": [
          "round 1 repair -> ASan: heap-buffer-overflow at weather.cpp:17",
          "GREEN on round 2 (CMake+ASan+CTest)"
        ],
        "explain": {
          "hu": "A javított `std::span` verzió tisztán átmegy a CTest + ASan kapun.",
          "en": "The patched `std::span` code passes CTest + ASan cleanly.",
          "zh": "改用 `std::span` 修复后顺利通过 CTest 与 ASan。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "budget",
            "v": "max 3 rounds"
          }
        ],
        "out": [
          "round 1 repair -> ASan: heap-buffer-overflow at weather.cpp:17",
          "GREEN on round 2 (CMake+ASan+CTest)"
        ],
        "explain": {
          "hu": "3 sikertelen kör után eszkalál emberi szakértőhöz.",
          "en": "Escalates cleanly after 3 failed repair rounds.",
          "zh": "3 轮未愈则优雅升级人工审查。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kritikus az ASan/UBSan bekapcsolása a C++ önjavító ágensek tesztkapujában?",
        "en": "Why is enabling ASan/UBSan critical in a C++ self-healing agent's test gate?",
        "zh": "为什么 C++ 自愈智能体的测试门禁中必须开启 ASan/UBSan？"
      },
      "opts": [
        {
          "hu": "Különben a csendes memória-felülírások és UB hibák zöld tesztekkel csúsznának ki élesbe!",
          "en": "Otherwise silent memory corruption and UB bugs can pass plain tests and crash in production!",
          "zh": "否则静默内存越界与未定义行为可能蒙混通过普通测试，最终在生产环境崩溃！"
        },
        {
          "hu": "Kétszer kisebb binárist csinál",
          "en": "Shrinks binary size by 2x",
          "zh": "使二进制缩小一半"
        },
        {
          "hu": "Kikapcsolja a `ctest`-et",
          "en": "Disables `ctest`",
          "zh": "关闭 `ctest`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A C++ memória- és UB-hibái gyakran csak ASan/UBSan alatt buknak le determinisztikusan.",
        "en": "Memory and UB bugs often stay silent until ASan/UBSan catches them deterministically.",
        "zh": "内存与 UB 缺陷在普通构建中常潜伏不发，开启消毒器即可确定性捕获。"
      }
    }
  },
  {
    "id": "cpp-50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] SIMD-gyorsított helyi Vektor RAG C++23-ban",
      "en": "[PRO] SIMD-Ready Local Vector RAG in C++23",
      "zh": "[PRO] C++23 SIMD 加速本地向量 RAG 引擎"
    },
    "summary": {
      "hu": "Folytonos `float` tömbös koszinusz-hasonlóság szub-milliszekundumos lokális kereséshez.",
      "en": "Contiguous `float` cosine similarity achieving sub-millisecond local RAG retrieval.",
      "zh": "基于连续 `float` 数组的亚毫秒级本地余弦检索。"
    },
    "agenticNote": {
      "hu": "Ugyanezt a C++ magot használja a FAISS és a hnswlib — C++23-ban néhány sorból kiépíthető saját lokális memóriamotor!",
      "en": "This same contiguous C++ kernel powers FAISS and hnswlib—ideal for embedded agent memory!",
      "zh": "FAISS 与 hnswlib 正是基于同样的连续内存 C++ 算子，可轻松打造嵌入式智能体记忆库！"
    },
    "code": "#include <cmath>\n#include <print>\n#include <span>\n\nfloat cosine(std::span<const float> a, std::span<const float> b) {\n    float dot = 0.0f, na = 0.0f, nb = 0.0f;\n    for (std::size_t i = 0; i < a.size(); ++i) {\n        dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i];\n    }\n    return (na > 0.0f && nb > 0.0f) ? dot / (std::sqrt(na) * std::sqrt(nb)) : 0.0f;\n}\n\nint main() {\n    float q[2]{0.85f, 0.15f}, doc[2]{0.90f, 0.10f};\n    std::println(\"hit weather.cpp#L12 score={:.4f}\", cosine(q, doc));\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "inputs",
            "v": "std::span<const float>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Folytonos `float32` memória — az `-O3` automatikusan SIMD FMA utasításokra fordítja.",
          "en": "Contiguous `float32` spans auto-vectorize cleanly to SIMD FMA instructions under `-O3`.",
          "zh": "连续 `float32` 视图在 `-O3` 下自动向量化为 SIMD 乘加指令。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "guard",
            "v": "zero-norm safe"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nulla-vektor védelem elkerüli a `NaN` értékeket.",
          "en": "Zero-norm guard avoids `NaN` corruption.",
          "zh": "零向量守卫防止 `NaN` 污染。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "score",
            "v": "0.9985"
          }
        ],
        "out": [
          "hit weather.cpp#L12 score=0.9985"
        ],
        "explain": {
          "hu": "Villámgyors, nulla-allokációs lokális RAG találat.",
          "en": "Blazing-fast zero-allocation local RAG match.",
          "zh": "极速零分配的本地 RAG 检索命中。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért `float` (32-bit) a leggyakoribb embedding típus C++ vektor-motorokban `double` (64-bit) helyett?",
        "en": "Why do C++ vector engines prefer 32-bit `float` over 64-bit `double` for embeddings?",
        "zh": "为什么 C++ 向量检索引擎普遍用 32 位 `float` 而非 64 位 `double` 存储向量？"
      },
      "opts": [
        {
          "hu": "Feleannyi RAM/cache-sávszélességet igényel és kétszer annyi elem fér egy SIMD regiszterbe!",
          "en": "Uses half the RAM/cache bandwidth and packs twice as many lanes per SIMD register!",
          "zh": "内存与缓存带宽减半，且单个 SIMD 寄存器可并行处理两倍元素！"
        },
        {
          "hu": "Mert C++-ban nincs `double`",
          "en": "C++ has no `double`",
          "zh": "C++ 没有 `double`"
        },
        {
          "hu": "Mert a `double` nem támogatja a szorzást",
          "en": "`double` cannot multiply",
          "zh": "`double` 不能相乘"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az embedding vektoroknál a 32-bites `float` (vagy `fp16`/`int8`) ideális pontosság/sebesség arányt ad.",
        "en": "`float32` (and `fp16`/`int8`) hits the sweet spot of recall accuracy and SIMD memory bandwidth.",
        "zh": "`float32`（乃至 `fp16`/`int8`）在召回精度与 SIMD 带宽间达到最佳平衡。"
      }
    }
  },
  {
    "id": "cpp-51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Homokozós (Sandboxed) C++ ágens-futtatás",
      "en": "[PRO] Sandboxed C++ Agent Execution",
      "zh": "[PRO] 沙箱化 C++ 智能体安全执行"
    },
    "summary": {
      "hu": "Útvonal-börtön, engedélylistás parancsok, memóriakorlát (`rlimit`) és nulla `system()` hívás.",
      "en": "Path confinement, binary allowlists, `rlimit` bounds, and banning `std::system()`.",
      "zh": "路径牢笼、命令白名单、`rlimit` 资源上限与彻底禁用 `std::system()`。"
    },
    "agenticNote": {
      "hu": "C++-ban SOHA ne hívj `std::system()`-et vagy `popen()`-t LLM-ből származó stringgel — azonnali shell-injekció!",
      "en": "NEVER pass LLM-supplied text to `std::system()` or `popen()`—use `posix_spawn`/`execve` with allowlisted argv!",
      "zh": "严禁向 `std::system()` 或 `popen()` 传入 LLM 字符串，必须使用白名单参数数组！"
    },
    "code": "#include <print>\n#include <string_view>\n\nconstexpr bool is_allowed_tool(std::string_view bin) {\n    return bin == \"cmake\" || bin == \"ctest\";\n}\n\nint main() {\n    std::println(\"ctest allowed={}\", is_allowed_tool(\"ctest\"));\n    std::println(\"sh allowed={}\", is_allowed_tool(\"sh\"));\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "policy",
            "v": "constexpr allowlist"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szűk engedélylista (`cmake`, `ctest`) — minden más bináris alapból tiltott.",
          "en": "Tight allowlist (`cmake`, `ctest`) denies every other binary by default.",
          "zh": "严格白名单仅放行 `cmake` 与 `ctest`，其余默认拒绝。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "ctest",
            "v": "true"
          }
        ],
        "out": [
          "ctest allowed=true"
        ],
        "explain": {
          "hu": "Futtatáskor `RLIMIT_CPU` és `RLIMIT_AS` memóriakorlát is érvényesíthető a gyermekfolyamaton.",
          "en": "Pair with `RLIMIT_CPU`/`RLIMIT_AS` or container cgroups when spawning children.",
          "zh": "启动子进程时叠加 `RLIMIT_CPU`/`RLIMIT_AS` 或容器 cgroup 限制。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "sh",
            "v": "false (BLOCKED)"
          }
        ],
        "out": [
          "ctest allowed=true",
          "sh allowed=false"
        ],
        "explain": {
          "hu": "Shell hozzáférés teljes kizárása.",
          "en": "Shell invocation completely blocked.",
          "zh": "彻底阻断任意 Shell 调用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tiltott a `std::system(cmd.c_str())` egy C++ ágens vagy MCP szerver kódban?",
        "en": "Why is `std::system(cmd.c_str())` forbidden in C++ agent or MCP server code?",
        "zh": "为什么 C++ 智能体与 MCP 服务器严禁使用 `std::system(cmd.c_str())`？"
      },
      "opts": [
        {
          "hu": "Rendszer-shellen keresztül futtatja a stringet, ami kritikus parancs-injekciós sebezhetőség",
          "en": "Invokes a system shell on a single string, opening critical command-injection flaws",
          "zh": "通过系统 Shell 解析单字符串命令，存在高危命令注入漏洞"
        },
        {
          "hu": "Csak C++11-ben létezett",
          "en": "Removed after C++11",
          "zh": "C++11 后已移除"
        },
        {
          "hu": "Nem ad vissza `int`-et",
          "en": "Returns void",
          "zh": "无返回值"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig shell-mentes `posix_spawn`/`execve` + szigorú allowlist + OS sandbox kombinációt használj.",
        "en": "Always use shell-free `posix_spawn`/`execve` with an allowlist inside an OS sandbox.",
        "zh": "始终使用无 Shell 的 `posix_spawn`/`execve` 配合白名单与系统沙箱。"
      }
    }
  },
  {
    "id": "cpp-52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Copy Parsing & `std::pmr` Arena Allokátorok",
      "en": "[PRO] Zero-Copy Parsing & `std::pmr` Arena Allocators",
      "zh": "[PRO] 零拷贝解析与 `std::pmr` 内存池分配器"
    },
    "summary": {
      "hu": "Stack-pufferelt `monotonic_buffer_resource`: 100x gyorsabb kérésenkénti allokáció 1 lépéses ürítéssel.",
      "en": "Stack-backed `monotonic_buffer_resource`: 100x faster per-request allocations freed in O(1).",
      "zh": "栈支撑的 `monotonic_buffer_resource` 单调内存池，单次请求分配提速百倍并 O(1) 整体回收。"
    },
    "agenticNote": {
      "hu": "Nagy forgalmú C++ inference és MCP szerverek kérésenkénti aréna-allokátorral nulla heap-fragmentációval futnak!",
      "en": "Per-request `pmr` arenas eliminate heap fragmentation in high-QPS C++ MCP and inference servers!",
      "zh": "按请求分配的 `pmr` 内存池在高并发 C++ 推理与 MCP 服务中彻底消除堆碎片！"
    },
    "code": "#include <array>\n#include <cstddef>\n#include <memory_resource>\n#include <print>\n#include <vector>\n\nint main() {\n    std::array<std::byte, 1024> stack_buf{};\n    std::pmr::monotonic_buffer_resource arena{stack_buf.data(), stack_buf.size()};\n    std::pmr::vector<int> nums{&arena};\n    nums.push_back(-7); nums.push_back(-2); nums.push_back(0);\n    std::println(\"arena nums={} (0 malloc calls!)\", nums.size());\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "stack_buf",
            "v": "1024B on stack"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 1 KB-os munkaterület közvetlenül a stacken foglalódik le.",
          "en": "A 1 KB scratch arena lives directly on the stack.",
          "zh": "1 KB 临时工作池直接位于栈上。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "arena",
            "v": "bump-pointer O(1) alloc"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `monotonic_buffer_resource` egyszerű mutató-léptetéssel (bump pointer) foglal memóriát.",
          "en": "`monotonic_buffer_resource` allocates with a single pointer increment.",
          "zh": "`monotonic_buffer_resource` 仅靠指针递增即可 O(1) 极速分配。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "malloc",
            "v": "0 heap calls"
          }
        ],
        "out": [
          "arena nums=3 (0 malloc calls!)"
        ],
        "explain": {
          "hu": "A függvény végén az egész aréna egyetlen stack-visszalépéssel felszabadul.",
          "en": "Everything frees in one instant stack pop at scope exit.",
          "zh": "函数退出时随栈帧整体 O(1) 释放。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a `std::pmr::monotonic_buffer_resource` (arena allocator) fő teljesítményelőnye?",
        "en": "What is the main performance advantage of `std::pmr::monotonic_buffer_resource`?",
        "zh": "`std::pmr::monotonic_buffer_resource`（区域内存池）的核心性能优势是什么？"
      },
      "opts": [
        {
          "hu": "Villámgyors bump-pointer allokáció és egyetlen O(1) tömeges felszabadítás a kérés végén",
          "en": "Ultra-fast bump-pointer allocations with O(1) bulk deallocation at request end",
          "zh": "极速指针递增分配，并在请求结束时一次性 O(1) 批量回收"
        },
        {
          "hu": "Automatikusan elosztja a memóriát hálózaton",
          "en": "Distributes memory over TCP",
          "zh": "通过网络分布内存"
        },
        {
          "hu": "Kikapcsolja a típusellenőrzést",
          "en": "Disables type checks",
          "zh": "关闭类型检查"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kérés-alapú szerverekben és AST/JSON parserekben drámaian csökkenti a `malloc`/`free` overheadet.",
        "en": "Dramatically slashes `malloc`/`free` overhead in parsers, game frames, and request handlers.",
        "zh": "在解析器、游戏帧与请求处理场景中大幅削减 `malloc`/`free` 开销。"
      }
    }
  },
  {
    "id": "cpp-53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Hordozható C++23 Build, Clang-Tidy & LTO",
      "en": "[PRO] Production C++23 Builds, Clang-Tidy & LTO",
      "zh": "[PRO] 生产级 C++23 构建、Clang-Tidy 与 LTO 优化"
    },
    "summary": {
      "hu": "Statikus elemzés (`clang-tidy`), Link-Time Optimization (`-flto`) és reprodukálható kiadások.",
      "en": "Static analysis (`clang-tidy`), Link-Time Optimization (`-flto`), and hardened release flags.",
      "zh": "静态检查 `clang-tidy`、链接时优化（LTO）与安全加固发布构建。"
    },
    "agenticNote": {
      "hu": "A `compile_commands.json` (`-DCMAKE_EXPORT_COMPILE_COMMANDS=ON`) elengedhetetlen a `clang-tidy` és a C++ kódoló ágensek pontos kódelemzéséhez!",
      "en": "Exporting `compile_commands.json` lets `clang-tidy` and C++ agents inspect exact include paths and flags!",
      "zh": "导出 `compile_commands.json` 让 `clang-tidy` 与 C++ 智能体精准掌握头文件与编译宏！"
    },
    "code": "#include <print>\n\nint main() {\n    constexpr bool hardened = true;\n    std::println(\"Release profile: C++23 + LTO + clang-tidy={}\", hardened);\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "flags",
            "v": "-O3 -flto -D_FORTIFY_SOURCE=2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A debug/CI build ASan+UBSan-nal fut, a kiadási build pedig `-O3 -flto` + stack-protectorral.",
          "en": "CI runs Debug + ASan/UBSan; Release ships `-O3 -flto` with stack hardening.",
          "zh": "CI 跑 Debug + ASan/UBSan，生产发布用 `-O3 -flto` 与栈保护加固。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "tidy",
            "v": "modernize-* & bugprone-*"
          }
        ],
        "out": [
          "Release profile: C++23 + LTO + clang-tidy=true"
        ],
        "explain": {
          "hu": "A `clang-tidy` automatikusan jelzi a nyers pointereket és use-after-move hibákat.",
          "en": "`clang-tidy` catches use-after-move, raw owning pointers, and narrowing statically.",
          "zh": "`clang-tidy` 静态拦截移动后使用、裸所有权指针与隐式窄化。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "export",
            "v": "compile_commands.json"
          }
        ],
        "out": [
          "Release profile: C++23 + LTO + clang-tidy=true"
        ],
        "explain": {
          "hu": "Minden modern LSP (`clangd`) és ágens ebből nyeri a pontos fordítási kontextust.",
          "en": "Powers `clangd` LSP and accurate agent refactoring.",
          "zh": "为 `clangd` 与智能体精准重构提供完整编译数据库。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes bekapcsolni a `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON` opciót minden CMake projektben?",
        "en": "Why enable `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON` in every CMake project?",
        "zh": "为什么建议在每个 CMake 项目中开启 `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON`？"
      },
      "opts": [
        {
          "hu": "Legenerálja a `compile_commands.json`-t, amiből `clangd`, `clang-tidy` és AI ágensek pontosan látják a fordítási opciókat",
          "en": "Generates `compile_commands.json` so `clangd`, `clang-tidy`, and AI agents know exact build flags",
          "zh": "生成 `compile_commands.json`，供 `clangd`、`clang-tidy` 与 AI 智能体准确解析项目"
        },
        {
          "hu": "Letölti a külső könyvtárakat",
          "en": "Downloads third-party packages",
          "zh": "下载第三方库"
        },
        {
          "hu": "Kikapcsolja a figyelmeztetéseket",
          "en": "Silences all warnings",
          "zh": "关闭所有警告"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `compile_commands.json` a modern C++ fejlesztői eszközök (LSP, linter, ágens) közös nyelve.",
        "en": "`compile_commands.json` is the universal lingua franca for modern C++ tooling.",
        "zh": "`compile_commands.json` 是现代 C++ 工具链（LSP、静态分析、智能体）的通用语言。"
      }
    }
  },
  {
    "id": "cpp-54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Záróprojekt: Autonóm C++23 Repo Auditor Ágens",
      "en": "[PRO] Capstone: Autonomous C++23 Repo Auditor Agent",
      "zh": "[PRO] 终极实战：自治 C++23 仓库审计智能体"
    },
    "summary": {
      "hu": "Összeköti a RAII-t, `std::optional`/`std::expected`-et, `jthread` költségkeretet és az ASan+CTest kaput.",
      "en": "Unites RAII, `std::optional`/`expected`, `jthread` budgets, and ASan+CTest release gates.",
      "zh": "融合 RAII、`std::optional`/`expected`、`jthread` 预算与 ASan+CTest 门禁的终极自治审计智能体。"
    },
    "agenticNote": {
      "hu": "Gratulálunk! Ez a modern, biztonságos, 0-GC C++23 ágens-architektúra — másold ki a teljes sablonokat az Ágens Stúdióból!",
      "en": "Congratulations! You've mastered modern zero-GC C++23 agent architecture—grab the full kits in Agentic Studio!",
      "zh": "恭喜通关！你已掌握现代零 GC C++23 智能体架构——前往智能体工坊复制完整蓝图！"
    },
    "code": "#include <print>\n#include <string_view>\n#include <vector>\n\nstruct Finding { std::string_view rule; bool passed; };\n\nstd::string_view audit(const std::vector<Finding>& items) {\n    for (const auto& f : items)\n        if (!f.passed) return \"BLOCK\";\n    return \"PASS\";\n}\n\nint main() {\n    std::vector<Finding> gates{{\"raii-only\", true}, {\"asan-ubsan\", true}, {\"ctest\", true}};\n    std::println(\"C++23 Repo Auditor: {}\", audit(gates));\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "policy",
            "v": "fail-closed gate"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden biztonsági és memória-kapunak zöldnek kell lennie a kiadáshoz.",
          "en": "Every memory-safety and test gate must pass before release.",
          "zh": "所有内存安全与测试门禁必须全部通过才能放行。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "gates",
            "v": "RAII + ASan/UBSan + CTest"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nulla nyers `new`/`delete`, 0 ASan hiba, 100% zöld CTest.",
          "en": "Zero raw `new`/`delete`, zero sanitizer faults, 100% passing CTest.",
          "zh": "零裸 `new`/`delete`，零消毒器告警，CTest 100% 通过。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "status",
            "v": "PASS"
          }
        ],
        "out": [
          "C++23 Repo Auditor: PASS"
        ],
        "explain": {
          "hu": "Készen áll a produkciós natív C++23 kiadásra!",
          "en": "Cleared for production native C++23 deployment!",
          "zh": "原生 C++23 仓库审计通过，可安全发布！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 4 pillér garantálja egy modern C++23 ágens-rendszer biztonságát?",
        "en": "Which 4 pillars guarantee reliability in a modern C++23 agent system?",
        "zh": "哪四大支柱保障现代 C++23 智能体系统的安全与可靠？"
      },
      "opts": [
        {
          "hu": "RAII / Rule of Zero, `std::optional`/`expected` + `span`, ASan/UBSan + CTest, és shell-mentes allowlist sandbox",
          "en": "RAII / Rule of Zero, `std::optional`/`expected` + `span`, ASan/UBSan + CTest, and shell-free allowlist sandbox",
          "zh": "RAII/零法则、`std::optional`/`expected`+`span`、ASan/UBSan+CTest 与无 Shell 白名单沙箱"
        },
        {
          "hu": "Nyers `new`/`delete`, `std::system()`, `printf` és kikapcsolt figyelmeztetések",
          "en": "Raw `new`/`delete`, `std::system()`, `printf`, and suppressed warnings",
          "zh": "裸 `new`/`delete`、`std::system()`、`printf` 与屏蔽所有警告"
        },
        {
          "hu": "Csak kézi tesztelés",
          "en": "Manual testing only",
          "zh": "纯人工测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A modern C++23 fegyelmezett RAII + sanitizer + típusrendszer mellett egyszerre villámgyors és megbízható.",
        "en": "Disciplined RAII, sanitizers, and C++23 value types deliver both bare-metal speed and safety.",
        "zh": "严谨的 RAII、消毒器与 C++23 值类型兼得裸机速度与工程安全。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
