window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "`std::optional(0)` igazságértéke",
        "en": "Truthiness of `std::optional(0)`",
        "zh": "`std::optional(0)` 的真值判定"
      },
      "prompt": {
        "hu": "Mit ír ki ez a C++23 program?",
        "en": "What does this C++23 snippet print?",
        "zh": "这段 C++23 代码会打印什么？"
      },
      "code": "std::optional<int> t = 0;\nstd::println(\"{}\", t ? \"ONLINE\" : \"OFFLINE\");",
      "options": [
        {
          "hu": "`ONLINE`",
          "en": "`ONLINE`",
          "zh": "`ONLINE`"
        },
        {
          "hu": "`OFFLINE`",
          "en": "`OFFLINE`",
          "zh": "`OFFLINE`"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `std::optional` bool-vizsgálata `has_value()`-t ellenőrzi; `0` jelen van, ezért `ONLINE`!",
        "en": "`operator bool` checks `has_value()`; `0` is present, so it prints `ONLINE`!",
        "zh": "`operator bool` 检查是否有值，`0` 属于有效值，因此输出 `ONLINE`！"
      }
    },
    {
      "title": {
        "hu": "`std::unordered_map` `[]` csapda",
        "en": "The `unordered_map[]` Side Effect",
        "zh": "`unordered_map[]` 静默插入陷阱"
      },
      "prompt": {
        "hu": "Mennyi lesz `m.size()` a kiírásnál?",
        "en": "What will `m.size()` print?",
        "zh": "最终打印的 `m.size()` 是多少？"
      },
      "code": "std::unordered_map<std::string, int> m{{\"Hill\", -7}};\nint x = m[\"Lake\"];\nstd::println(\"size={} x={}\", m.size(), x);",
      "options": [
        {
          "hu": "`size=1 x=0`",
          "en": "`size=1 x=0`",
          "zh": "`size=1 x=0`"
        },
        {
          "hu": "`size=2 x=0`",
          "en": "`size=2 x=0`",
          "zh": "`size=2 x=0`"
        },
        {
          "hu": "Kivétel (`out_of_range`)",
          "en": "Throws `out_of_range`",
          "zh": "抛出 `out_of_range`"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "Az `m[\"Lake\"]` beszúrja a hiányzó kulcsot `0` értékkel — olvasáshoz mindig `.find()`-ot használj!",
        "en": "`m[\"Lake\"]` silently inserts `{\"Lake\", 0}`—always use `.find()` for reads!",
        "zh": "`m[\"Lake\"]` 会静默插入 `{\"Lake\", 0}`，只读查询务必用 `.find()`！"
      }
    },
    {
      "title": {
        "hu": "`std::unique_ptr` mozgatása",
        "en": "Moving a `std::unique_ptr`",
        "zh": "移动 `std::unique_ptr` 所有权"
      },
      "prompt": {
        "hu": "Mi lesz `p1 == nullptr` értéke `std::move` után?",
        "en": "What is `p1 == nullptr` after `std::move`?",
        "zh": "执行 `std::move` 后 `p1 == nullptr` 的值是什么？"
      },
      "code": "auto p1 = std::make_unique<int>(9);\nauto p2 = std::move(p1);\nstd::println(\"{}\", p1 == nullptr);",
      "options": [
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "Undefined behavior",
          "en": "Undefined behavior",
          "zh": "未定义行为"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A tulajdonjog `p2`-höz került, `p1` garantáltan `nullptr` lesz.",
        "en": "Ownership transferred to `p2`; moved-from `unique_ptr` is guaranteed `nullptr`.",
        "zh": "所有权移交给 `p2` 后，被移空的 `unique_ptr` 保证为 `nullptr`。"
      }
    },
    {
      "title": {
        "hu": "`std::from_chars` részleges parszolás",
        "en": "`std::from_chars` Trailing Chars",
        "zh": "`std::from_chars` 尾部字符"
      },
      "prompt": {
        "hu": "Mit ad vissza a mi `parse_int(\"12px\")` függvényünk `ptr == end` ellenőrzéssel?",
        "en": "What does our `parse_int(\"12px\")` return when checking `ptr == end`?",
        "zh": "带有 `ptr == end` 校验的 `parse_int(\"12px\")` 返回什么？"
      },
      "code": "auto res = parse_int(\"12px\");\nstd::println(\"{}\", res.has_value());",
      "options": [
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "`false` (`std::nullopt`)",
          "en": "`false` (`std::nullopt`)",
          "zh": "`false`（`std::nullopt`）"
        },
        {
          "hu": "`12`",
          "en": "`12`",
          "zh": "`12`"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A `ptr` a `'p'` karakteren áll meg, így `ptr != end`, tehát tisztán elutasítja a hibás bemenetet.",
        "en": "`ptr` stops at `'p'` before `end`, cleanly rejecting trailing non-digits.",
        "zh": "`ptr` 停在 `'p'` 处未抵达末尾，因此安全拒绝非法文本。"
      }
    },
    {
      "title": {
        "hu": "RAII destruktor sorrend",
        "en": "RAII Destructor Order",
        "zh": "RAII 析构顺序"
      },
      "prompt": {
        "hu": "Milyen sorrendben futnak le a lokális RAII objektumok destruktorai?",
        "en": "In what order are local RAII destructors called at block exit?",
        "zh": "离开作用域时，局部 RAII 对象按什么顺序析构？"
      },
      "code": "{\n    ScopeGuard a{\"A\"};\n    ScopeGuard b{\"B\"};\n}",
      "options": [
        {
          "hu": "Előbb `A`, majd `B`",
          "en": "`A` then `B`",
          "zh": "先 `A` 后 `B`"
        },
        {
          "hu": "Fordított (LIFO) sorrendben: előbb `B`, majd `A`",
          "en": "Reverse (LIFO) order: `B` then `A`",
          "zh": "逆序（后进先出）：先 `B` 后 `A`"
        },
        {
          "hu": "Véletlen sorrendben",
          "en": "Random order",
          "zh": "随机顺序"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A C++ verem-élettartam mindig fordított (LIFO) sorrendben bontja le a függőségeket.",
        "en": "C++ always unwinds stack objects in strict reverse (LIFO) construction order.",
        "zh": "C++ 栈对象始终严格按构造的逆序（LIFO）执行析构。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Építs `std::nullopt`-biztos `warmest` függvényt",
        "en": "Build a `std::nullopt`-Safe `warmest` Function",
        "zh": "组装安全处理 `std::nullopt` 的 `warmest` 函数"
      },
      "correctLines": [
        "std::optional<Station> warmest(std::span<const Station> list) {",
        "    std::optional<Station> best;",
        "    for (const auto& s : list) {",
        "        if (!s.temp.has_value()) continue;",
        "        if (!best || *s.temp > *best->temp) best = s;",
        "    }",
        "    return best;",
        "}"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        4,
        6,
        5,
        7
      ],
      "hint": {
        "hu": "Függvényfej, üres `best`, ciklus, `!has_value()` átugrás, összehasonlítás, `return best`.",
        "en": "Header, empty `best`, loop, skip `!has_value()`, update `best`, return.",
        "zh": "先函数头与空 `best`，循环内跳过空值并比较更新，最后返回。"
      }
    },
    {
      "title": {
        "hu": "RAII `std::jthread` + `std::stop_token`",
        "en": "RAII `std::jthread` with `std::stop_token`",
        "zh": "RAII `std::jthread` 协作取消"
      },
      "correctLines": [
        "std::stop_source stop;",
        "std::jthread worker([](std::stop_token st) {",
        "    while (!st.stop_requested()) {",
        "        step_agent();",
        "    }",
        "}, stop.get_token());"
      ],
      "scrambledOrder": [
        1,
        0,
        2,
        4,
        3,
        5
      ],
      "hint": {
        "hu": "`stop_source` először, majd `jthread` lambda, `while (!st.stop_requested())`, `step_agent()`.",
        "en": "Declare `stop_source`, construct `jthread`, loop while not stopped.",
        "zh": "先声明 `stop_source`，再构造 `jthread` 并在循环中检测取消令牌。"
      }
    },
    {
      "title": {
        "hu": "C++23 `std::expected` validátor",
        "en": "C++23 `std::expected` Validator",
        "zh": "C++23 `std::expected` 校验器"
      },
      "correctLines": [
        "std::expected<int, std::string> parse_port(int p) {",
        "    if (p < 1 || p > 65535) {",
        "        return std::unexpected(\"invalid port\");",
        "    }",
        "    return p;",
        "}"
      ],
      "scrambledOrder": [
        1,
        0,
        2,
        4,
        3,
        5
      ],
      "hint": {
        "hu": "Szignatúra, tartomány-ellenőrzés, `std::unexpected`, végül `return p;`.",
        "en": "Signature, bounds check, `std::unexpected`, then `return p;`.",
        "zh": "签名、边界判断、返回 `std::unexpected`，最后返回有效值。"
      }
    },
    {
      "title": {
        "hu": "`std::pmr` stack arena allokátor",
        "en": "`std::pmr` Stack Arena Allocator",
        "zh": "`std::pmr` 栈上内存池"
      },
      "correctLines": [
        "std::array<std::byte, 1024> buf{};",
        "std::pmr::monotonic_buffer_resource arena{buf.data(), buf.size()};",
        "std::pmr::vector<int> nums{&arena};",
        "nums.push_back(-2);",
        "std::println(\"n={}\", nums.size());"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        4
      ],
      "hint": {
        "hu": "Stack buffer → `arena` → `pmr::vector` → `push_back` → `println`.",
        "en": "Stack buffer first, then arena, pmr vector, push_back, print.",
        "zh": "依次为栈缓冲、内存池、pmr 向量、追加元素、打印。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "RAII & Ownership Aréna #1: Dangling `string_view`",
        "en": "RAII & Ownership Arena #1: Dangling `string_view`",
        "zh": "RAII 与所有权竞技场 #1：悬垂 `string_view`"
      },
      "prompt": {
        "hu": "Miért buktatja le az AddressSanitizer ezt a függvényt?",
        "en": "Why does AddressSanitizer immediately flag this function?",
        "zh": "为什么 AddressSanitizer 会立即对该函数报内存错误？"
      },
      "code": "std::string_view make_tag(int id) {\n    std::string tmp = \"sensor-\" + std::to_string(id);\n    return tmp; // BUG!\n}",
      "options": [
        {
          "hu": "A `tmp` megsemmisül visszatéréskor, így a visszaadott `string_view` felszabadított memóriára mutat (use-after-free)!",
          "en": "`tmp` is destroyed on return, leaving the returned `string_view` dangling (use-after-free)!",
          "zh": "`tmp` 在返回时销毁，返回的 `string_view` 指向已释放内存（悬垂视图）！"
        },
        {
          "hu": "A `std::to_string` lassú",
          "en": "`std::to_string` is slow",
          "zh": "`std::to_string` 太慢"
        },
        {
          "hu": "Nem szabad `+` operátort használni",
          "en": "Cannot use `+` on strings",
          "zh": "不能拼接字符串"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Új szöveg létrehozásakor mindig tulajdonló `std::string`-et adj vissza (RVO nulla másolással megoldja)!",
        "en": "Return an owning `std::string` when creating text (NRVO eliminates any copy)!",
        "zh": "构造新文本时务必返回拥有所有权的 `std::string`（NRVO 零拷贝）！"
      }
    },
    {
      "title": {
        "hu": "RAII & Ownership Aréna #2: Elfelejtett `join()`",
        "en": "RAII & Ownership Arena #2: Unjoined `std::thread`",
        "zh": "RAII 与所有权竞技场 #2：未汇合的 `std::thread`"
      },
      "prompt": {
        "hu": "Mi történik, ha egy joinable `std::thread` destruálódik `join()` vagy `detach()` nélkül?",
        "en": "What happens when a joinable `std::thread` is destroyed without `join()` or `detach()`?",
        "zh": "可汇合的 `std::thread` 在未调用 `join()` 或 `detach()` 时析构会发生什么？"
      },
      "options": [
        {
          "hu": "Azonnal leállítja az egész folyamatot `std::terminate()` hívással — használj `std::jthread`-et!",
          "en": "Immediately aborts the process via `std::terminate()`—use `std::jthread` instead!",
          "zh": "立即调用 `std::terminate()` 强制终止进程——请改用 `std::jthread`！"
        },
        {
          "hu": "Automatikusan `join()`-olja magát",
          "en": "Automatically joins itself",
          "zh": "自动调用 `join()`"
        },
        {
          "hu": "Figyelmeztetést ír ki és folytatja",
          "en": "Prints a warning and continues",
          "zh": "打印警告后继续"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A C++20 `std::jthread` pont ezt a végzetes láblövést szüntette meg RAII-val.",
        "en": "C++20 `std::jthread` fixes this footgun by auto-stopping and joining in its destructor.",
        "zh": "C++20 的 `std::jthread` 通过 RAII 析构自动停止并汇合，彻底消灭该隐患。"
      }
    },
    {
      "title": {
        "hu": "RAII & Ownership Aréna #3: Üres `std::optional`",
        "en": "RAII & Ownership Arena #3: Unchecked `*opt`",
        "zh": "RAII 与所有权竞技场 #3：未校验的 `*opt`"
      },
      "prompt": {
        "hu": "Melyik a biztonságos módja egy `std::optional<int>` kiolvasásának, ha lehet `std::nullopt`?",
        "en": "Which is the safe way to unwrap a `std::optional<int>` that might be `std::nullopt`?",
        "zh": "读取可能为 `std::nullopt` 的 `std::optional<int>` 时哪种做法安全？"
      },
      "options": [
        {
          "hu": "`if (opt.has_value()) { use(*opt); }` vagy `.value()` / C++23 `.transform(...)`",
          "en": "`if (opt.has_value()) { use(*opt); }` or `.value()` / C++23 `.transform(...)`",
          "zh": "`if (opt.has_value()) { use(*opt); }` 或 `.value()` / C++23 `.transform(...)`"
        },
        {
          "hu": "Közvetlen `*opt` ellenőrzés nélkül",
          "en": "Direct `*opt` without checking",
          "zh": "直接解引用 `*opt`"
        },
        {
          "hu": "`reinterpret_cast<int&>(opt)`",
          "en": "`reinterpret_cast<int&>(opt)`",
          "zh": "`reinterpret_cast<int&>(opt)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az ellenőrizetlen `*opt` üres optional-ön undefined behavior.",
        "en": "Unchecked `*opt` on `std::nullopt` is undefined behavior.",
        "zh": "对空 optional 直接 `*opt` 属于未定义行为。"
      }
    },
    {
      "title": {
        "hu": "RAII & Ownership Aréna #4: Dupla mutex deadlock",
        "en": "RAII & Ownership Arena #4: Multi-Mutex Deadlock",
        "zh": "RAII 与所有权竞技场 #4：多锁死锁防护"
      },
      "prompt": {
        "hu": "Két mutexet (`m1`, `m2`) kell egyszerre zárolnod több szálból holtpont nélkül. Mit használsz?",
        "en": "You must lock both `m1` and `m2` simultaneously across threads without deadlocking. What do you use?",
        "zh": "多线程需同时锁定 `m1` 和 `m2` 且杜绝死锁，应使用什么？"
      },
      "options": [
        {
          "hu": "`std::scoped_lock lock(m1, m2);`",
          "en": "`std::scoped_lock lock(m1, m2);`",
          "zh": "`std::scoped_lock lock(m1, m2);`"
        },
        {
          "hu": "`m1.lock(); m2.lock();` kézzel",
          "en": "Manual `m1.lock(); m2.lock();`",
          "zh": "手动依次 `m1.lock(); m2.lock();`"
        },
        {
          "hu": "Elhagyod a lockokat",
          "en": "Skip locking completely",
          "zh": "干脆不加锁"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `std::scoped_lock` egyszerre holtpontmentes és RAII kivételbiztos.",
        "en": "`std::scoped_lock` provides both deadlock avoidance and RAII exception safety.",
        "zh": "`std::scoped_lock` 同时实现免死锁与 RAII 异常安全。"
      }
    },
    {
      "title": {
        "hu": "RAII & Ownership Aréna #5: `noexcept` move",
        "en": "RAII & Ownership Arena #5: `noexcept` Move",
        "zh": "RAII 与所有权竞技场 #5：`noexcept` 移动"
      },
      "prompt": {
        "hu": "Miért érdemes `noexcept`-nek jelölni egy egyedi osztály move konstruktorát?",
        "en": "Why mark a custom class's move constructor `noexcept`?",
        "zh": "为什么自定义类的移动构造函数应当标注 `noexcept`？"
      },
      "options": [
        {
          "hu": "Így a `std::vector` átméretezéskor O(1) mozgatást használ lassú másolás helyett",
          "en": "Allows `std::vector` reallocation to move in O(1) instead of copying every element",
          "zh": "让 `std::vector` 扩容时采用 O(1) 移动而非逐个拷贝"
        },
        {
          "hu": "Kikapcsolja a destruktort",
          "en": "Disables the destructor",
          "zh": "关闭析构函数"
        },
        {
          "hu": "Kötelező szintaxis C++23-ban",
          "en": "Mandatory syntax in C++23",
          "zh": "C++23 强制语法"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `noexcept` oldja fel a `std::move_if_noexcept` optimalizációt a teljes STL-ben.",
        "en": "`noexcept` unlocks `std::move_if_noexcept` across STL containers.",
        "zh": "`noexcept` 解锁整个 STL 容器的 `std::move_if_noexcept` 优化。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: C++ patch ellenőrzése",
        "en": "Agent Router #1: Verifying a C++ Patch",
        "zh": "智能体路由 #1：校验 C++ 代码补丁"
      },
      "scenario": {
        "hu": "A kódoló ágens átírt egy C++23 vektor-kereső függvényt. Milyen ellenőrzést futtasson?",
        "en": "The coding agent modified a C++23 vector search kernel. Which verification build must run?",
        "zh": "编码智能体修改了 C++23 向量检索算子，应运行哪种验证构建？"
      },
      "options": [
        {
          "hu": "CMake build `-Wall -Wextra -Werror -fsanitize=address,undefined` + `ctest`",
          "en": "CMake build with `-Wall -Wextra -Werror -fsanitize=address,undefined` + `ctest`",
          "zh": "开启 `-Wall -Wextra -Werror -fsanitize=address,undefined` 的 CMake 构建并运行 `ctest`"
        },
        {
          "hu": "Csak szintaxis-szemrevételezés",
          "en": "Visual check only",
          "zh": "仅目测代码"
        },
        {
          "hu": "Minden figyelmeztetés letiltása `-w`-vel",
          "en": "Suppress warnings with `-w`",
          "zh": "用 `-w` 屏蔽警告"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "ASan + UBSan + `-Werror` + `ctest` együtt kiszűri a memória- és logikai hibákat.",
        "en": "Combining `-Werror`, ASan/UBSan, and `ctest` catches memory and logic bugs together.",
        "zh": "`-Werror`、ASan/UBSan 与 `ctest` 联合拦截内存与逻辑缺陷。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Offline privát kódbázis",
        "en": "Agent Router #2: Air-Gapped Enterprise Inference",
        "zh": "智能体路由 #2：离线内网代码审计"
      },
      "scenario": {
        "hu": "Szigorúan bizalmas kódbázison internet nélkül kell strukturált JSON riportot generálni.",
        "en": "An air-gapped repo requires guaranteed JSON reports with zero external API traffic.",
        "zh": "高度机密的内网代码库需要在断网环境下稳定输出结构化 JSON 报告。"
      },
      "options": [
        {
          "hu": "Beágyazott C++ `llama.cpp` (Q4_K_M GGUF) + GBNF JSON grammatika + `std::expected` validátor",
          "en": "Embedded C++ `llama.cpp` (Q4_K_M GGUF) + GBNF JSON grammar + `std::expected` validator",
          "zh": "嵌入式 C++ `llama.cpp`（Q4_K_M GGUF）+ GBNF JSON 语法 + `std::expected` 校验器"
        },
        {
          "hu": "Nyilvános felhős API hívás",
          "en": "Call a public cloud API",
          "zh": "调用公网云 API"
        },
        {
          "hu": "Regex-szel kitalálni a kimenetet",
          "en": "Guess output with regex",
          "zh": "用正则硬猜"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "100% lokális, gyors és grammatika-szinten garantált JSON séma.",
        "en": "100% local, fast, and grammar-guaranteed structured JSON.",
        "zh": "100% 本地私密运行，且在采样层保证结构化 JSON。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Nagy QPS C++ MCP átjáró",
        "en": "Agent Router #3: Zero-Fragmentation MCP Gateway",
        "zh": "智能体路由 #3：高并发零碎片 MCP 网关"
      },
      "scenario": {
        "hu": "Másodpercenként 50 000 JSON-RPC üzenetet kell feldolgozni kis késleltetéssel és nulla heap-fragmentációval.",
        "en": "Process 50,000 JSON-RPC frames/sec with minimal tail latency and zero heap fragmentation.",
        "zh": "需要每秒处理 5 万条 JSON-RPC 帧，同时保持极低尾延迟与零堆碎片。"
      },
      "options": [
        {
          "hu": "Kérésenkénti `std::pmr::monotonic_buffer_resource` arena + `std::string_view` zero-copy parsing",
          "en": "Per-request `std::pmr::monotonic_buffer_resource` arena + `std::string_view` zero-copy parsing",
          "zh": "按请求分配的 `std::pmr` 内存池 + `std::string_view` 零拷贝解析"
        },
        {
          "hu": "Külön `std::list<std::string>` minden bájtra",
          "en": "A `std::list<std::string>` per byte",
          "zh": "每字节建一个 `std::list<std::string>`"
        },
        {
          "hu": "Globális `std::mutex` minden kérés körül",
          "en": "One global mutex around everything",
          "zh": "全局单把互斥锁串行化"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Aréna allokátor + `string_view` minimálisra csökkenti a `malloc` hívásokat.",
        "en": "Per-request arenas and `string_view` virtually eliminate `malloc` overhead.",
        "zh": "区域内存池配合 `string_view` 几乎完全消除 `malloc` 开销。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #4: C könyvtár becsomagolása",
        "en": "Agent Router #4: Wrapping a C Library Safely",
        "zh": "智能体路由 #4：安全封装 C 推理库"
      },
      "scenario": {
        "hu": "Egy C `ggml_context*` erőforrást kell használni kivételbiztos C++23 kódban.",
        "en": "You need to manage a C `ggml_context*` handle safely inside C++23 code.",
        "zh": "需要在 C++23 代码中安全管理 C 语言的 `ggml_context*` 句柄。"
      },
      "options": [
        {
          "hu": "`std::unique_ptr<ggml_context, GgmlDeleter>` RAII burkoló",
          "en": "`std::unique_ptr<ggml_context, GgmlDeleter>` RAII wrapper",
          "zh": "使用带自定义删除器的 `std::unique_ptr` RAII 封装"
        },
        {
          "hu": "Nyers `ggml_context*` pointer kézi `ggml_free` hívásokkal",
          "en": "Raw pointer with manual `ggml_free` calls",
          "zh": "裸指针配合手动 `ggml_free`"
        },
        {
          "hu": "Soha ne szabadítsd fel",
          "en": "Never free it",
          "zh": "永不释放"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A RAII custom deleter nulla többletköltséggel teszi szivárgásmentessé a C API-t.",
        "en": "Custom-deleter `unique_ptr` makes C handles leak-proof at zero runtime cost.",
        "zh": "自定义删除器 `unique_ptr` 以零开销实现 C 句柄绝不泄漏。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP & Biztonság #1: `stdout` pufferelés",
        "en": "MCP & Safety #1: Pipe Buffering Hang",
        "zh": "MCP 与安全 #1：管道缓冲卡死"
      },
      "prompt": {
        "hu": "A C++23 MCP szerver megkapja a `tools/list` kérést, kiírja a választ, mégis időtúllépés történik a kliensben. Mi hiányzik?",
        "en": "Your C++23 MCP server writes the `tools/list` JSON reply, yet the host times out. What's missing?",
        "zh": "C++23 MCP 服务器已写出 `tools/list` 响应，但宿主却超时，漏掉了什么？"
      },
      "code": "std::println(stdout, \"{}\", json_reply);\n// Missing line here!",
      "options": [
        {
          "hu": "`std::fflush(stdout);` a válaszsor azonnali kiküldéséhez a csővezetékbe",
          "en": "`std::fflush(stdout);` to flush the pipe buffer immediately",
          "zh": "缺少 `std::fflush(stdout);` 立即刷新管道缓冲"
        },
        {
          "hu": "`std::exit(0);`",
          "en": "`std::exit(0);`",
          "zh": "`std::exit(0);`"
        },
        {
          "hu": "`std::cout << std::hex;`",
          "en": "`std::cout << std::hex;`",
          "zh": "`std::cout << std::hex;`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Nem-interaktív pipe kimeneten a `stdout` blokk-pufferelt, ezért kötelező az explicit `fflush`.",
        "en": "Non-TTY pipe stdout is block-buffered; explicit `fflush` delivers the JSON-RPC frame immediately.",
        "zh": "非终端管道模式下 `stdout` 默认全缓冲，必须显式刷新。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #2: `std::system()` veszélye",
        "en": "MCP & Safety #2: Banning `std::system()`",
        "zh": "MCP 与安全 #2：禁用 `std::system()`"
      },
      "prompt": {
        "hu": "Miért tilos `std::system((\"ctest -R \" + filter).c_str())` egy MCP eszközben?",
        "en": "Why is `std::system((\"ctest -R \" + filter).c_str())` forbidden in an MCP tool?",
        "zh": "为什么 MCP 工具中严禁写 `std::system((\"ctest -R \" + filter).c_str())`？"
      },
      "options": [
        {
          "hu": "Ha `filter` értéke `\"foo; cat /etc/passwd\"`, a shell végrehajtja a támadó parancsát!",
          "en": "If `filter` contains `; cat /etc/passwd`, the shell executes arbitrary commands!",
          "zh": "若 `filter` 含 `; cat /etc/passwd`，Shell 将直接执行任意注入命令！"
        },
        {
          "hu": "Mert a `ctest` nem támogat `-R`-t",
          "en": "`ctest` has no `-R` flag",
          "zh": "`ctest` 没有 `-R` 参数"
        },
        {
          "hu": "Mert a `c_str()` másolja a memóriát",
          "en": "`c_str()` copies memory",
          "zh": "`c_str()` 拷贝内存"
        }
      ],
      "answer": 0,
      "exp": {
        "hu": "Használj shell-mentes `posix_spawn`/`execve`-t argumentumtömbbel és regex/karakter-allowlisttel.",
        "en": "Always spawn via shell-free `posix_spawn`/`execve` with strict argument allowlists.",
        "zh": "务必使用无 Shell 的 `posix_spawn`/`execve` 与严格参数白名单。"
      },
      "explain": {
        "hu": "Használj shell-mentes `posix_spawn`/`execve`-t argumentumtömbbel és regex/karakter-allowlisttel.",
        "en": "Always spawn via shell-free `posix_spawn`/`execve` with strict argument allowlists.",
        "zh": "务必使用无 Shell 的 `posix_spawn`/`execve` 与严格参数白名单。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #3: `stderr` naplózás",
        "en": "MCP & Safety #3: Clean `stderr` Telemetry",
        "zh": "MCP 与安全 #3：纯净 `stderr` 遥测"
      },
      "prompt": {
        "hu": "Melyik C++23 hívás naplóz biztonságosan egy stdio MCP szerverben?",
        "en": "Which C++23 statement logs safely inside a stdio MCP server?",
        "zh": "在 stdio MCP 服务器中哪条 C++23 日志语句是安全的？"
      },
      "options": [
        {
          "hu": "`std::println(stderr, \"{{\\\"tool\\\":\\\"weather\\\"}}\");`",
          "en": "`std::println(stderr, \"{{\\\"tool\\\":\\\"weather\\\"}}\");`",
          "zh": "`std::println(stderr, \"{{\\\"tool\\\":\\\"weather\\\"}}\");`"
        },
        {
          "hu": "`std::println(\"DEBUG starting tool\");`",
          "en": "`std::println(\"DEBUG starting tool\");`",
          "zh": "`std::println(\"DEBUG starting tool\");`"
        },
        {
          "hu": "`std::puts(\"ok\");`",
          "en": "`std::puts(\"ok\");`",
          "zh": "`std::puts(\"ok\");`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Csak `stderr`-re írj naplót, soha `stdout`-ra!",
        "en": "Always direct diagnostic output to `stderr`, never `stdout`!",
        "zh": "诊断日志只能发往 `stderr`，绝不能污染 `stdout`！"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #4: Testvérkönyvtár-bypass",
        "en": "MCP & Safety #4: Sibling Directory Bypass",
        "zh": "MCP 与安全 #4：同级目录前缀绕过"
      },
      "prompt": {
        "hu": "A munkakönyvtár `/app`, a kérés pedig `/app-secrets/key.pem`. Miért veszélyes a puszta `starts_with(\"/app\")`?",
        "en": "Workspace is `/app` and input resolves to `/app-secrets/key.pem`. Why does naive `starts_with(\"/app\")` fail?",
        "zh": "工作区是 `/app`，输入解析为 `/app-secrets/key.pem`，为何单纯 `starts_with(\"/app\")` 会被绕过？"
      },
      "options": [
        {
          "hu": "Mert `\"/app-secrets\"` is `\"/app\"`-pal kezdődik — mindig path-komponensenként (`lexically_relative`) ellenőrizz!",
          "en": "Because `\"/app-secrets\"` starts with `\"/app\"`—always validate component-wise via `lexically_relative`!",
          "zh": "因为 `\"/app-secrets\"` 同样以 `\"/app\"` 开头——必须用 `lexically_relative` 按路径组件校验！"
        },
        {
          "hu": "Mert a `.pem` kiterjesztés túl rövid",
          "en": "`.pem` is too short",
          "zh": "`.pem` 后缀太短"
        },
        {
          "hu": "Mert Linuxon nincs `/`",
          "en": "Linux has no `/`",
          "zh": "Linux 没有 `/`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Ellenőrizd, hogy `rel = target.lexically_relative(root)` nem üres és nem `\"..\"`-tal kezdődik.",
        "en": "Verify `target.lexically_relative(root)` is non-empty and does not begin with `\"..\"`.",
        "zh": "验证 `target.lexically_relative(root)` 非空且首组件不是 `\"..\"`。"
      }
    }
  ]
};
