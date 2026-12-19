window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "cpp-01",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Helló, Modern C++23 (`std::println`)",
      "en": "Hello, Modern C++23 (`std::println`)",
      "zh": "你好，现代 C++23 (`std::println`)"
    },
    "summary": {
      "hu": "Típusbiztos formázás `std::println`-nel a régi `printf` és `cout` helyett.",
      "en": "Type-safe formatting with C++23 `std::println`, leaving legacy `printf` behind.",
      "zh": "用 C++23 类型安全的 `std::println` 告别易错的旧式 `printf`。"
    },
    "agenticNote": {
      "hu": "Mindig `-Wall -Wextra -Werror` kapcsolókkal fordíts: a C++ fordító figyelmeztetései aranyat érnek az önjavító ágenseknek!",
      "en": "Always compile with `-Wall -Wextra -Werror`: strict compiler diagnostics power accurate C++ coding agents!",
      "zh": "始终启用 `-Wall -Wextra -Werror`，严格的编译器警告是 C++ 自愈智能体的最佳向导！"
    },
    "code": "#include <print>\n#include <string_view>\n\nint main() {\n    constexpr std::string_view lang = \"C++23\";\n    std::println(\"Hello from {}!\", lang);\n    return 0;\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "lang",
            "v": "\"C++23\" (constexpr)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `constexpr std::string_view` nulla heap-allokációval tárolja a szöveget.",
          "en": "`constexpr std::string_view` holds a non-owning compile-time string with zero heap allocation.",
          "zh": "`constexpr std::string_view` 在编译期零堆分配持有只读字符串视图。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "format",
            "v": "checked at compile time"
          }
        ],
        "out": [
          "Hello from C++23!"
        ],
        "explain": {
          "hu": "A `std::println` fordítási időben ellenőrzi a `{}` helyőrzőket.",
          "en": "`std::println` validates format placeholders at compile time.",
          "zh": "`std::println` 在编译期校验 `{}` 格式化占位符。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "exit",
            "v": "0"
          }
        ],
        "out": [
          "Hello from C++23!"
        ],
        "explain": {
          "hu": "Tiszta, gyors, natív gépi kódra forduló belépési pont.",
          "en": "Clean native machine-code entry point with zero runtime overhead.",
          "zh": "直接编译为高效原生机器码的入口点。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye a C++23 `std::println(\"{}\", x)` függvénynek a C `printf`-fel szemben?",
        "en": "What is the key advantage of C++23 `std::println(\"{}\", x)` over C `printf`?",
        "zh": "C++23 的 `std::println(\"{}\", x)` 相比 C 的 `printf` 有何核心优势？"
      },
      "opts": [
        {
          "hu": "Fordítási idejű típusbiztonság (nincs formátum-string sérülékenység vagy UB)",
          "en": "Compile-time type safety with zero format-string undefined behavior",
          "zh": "编译期类型安全，彻底消除格式化字符串未定义行为"
        },
        {
          "hu": "Csak egész számokat támogat",
          "en": "Supports integers only",
          "zh": "只支持整数"
        },
        {
          "hu": "Szemétgyűjtőt ad a C++-hoz",
          "en": "Adds a garbage collector to C++",
          "zh": "为 C++ 引入垃圾回收器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::format`/`std::println` ötvözi a `printf` sebességét a modern C++ statikus típusbiztonságával.",
        "en": "`std::println` combines `printf`-level performance with full compile-time type checking.",
        "zh": "`std::println` 兼具 `printf` 级性能与现代 C++ 的编译期类型检查。"
      }
    }
  },
  {
    "id": "cpp-02",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`const`, `constexpr` és egységes inicializálás (`{}`)",
      "en": "`const`, `constexpr` & Brace Initialization",
      "zh": "`const`、`constexpr` 与花括号初始化 (`{}`)"
    },
    "summary": {
      "hu": "Szűkítő konverziók (narrowing) megakadályozása `{}` inicializálással és fordítási idejű számítás.",
      "en": "Prevent narrowing conversions with `{}` initialization and evaluate constants at compile time.",
      "zh": "用 `{}` 阻止隐式窄化转换，并用 `constexpr` 实现编译期求值。"
    },
    "agenticNote": {
      "hu": "A `{}` inicializálás azonnal fordítási hibát ad, ha `double`-t próbál egy ágens `int`-be szuszakolni adatvesztéssel.",
      "en": "Brace init `{}` fails compilation immediately if an agent accidentally narrows a `double` into an `int`.",
      "zh": "花括号初始化在智能体误将 `double` 窄化为 `int` 时立即报编译错误。"
    },
    "code": "#include <print>\n\nconstexpr int to_kelvin(int c) { return c + 273; }\n\nint main() {\n    constexpr int freezing_k{to_kelvin(0)};\n    const int sensor_id{42};\n    std::println(\"id={} freezing={}K\", sensor_id, freezing_k);\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "constexpr",
            "v": "compile-time capable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `constexpr` függvény fordítási időben és futásidőben is hívható.",
          "en": "A `constexpr` function executes at compile time whenever inputs are constant.",
          "zh": "`constexpr` 函数在入参为常量时可直接于编译期求值。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "freezing_k",
            "v": "273 (computed at compile time)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `273` érték már a binárisban készen áll — 0 CPU ciklus futásidőben!",
          "en": "`273` is folded directly into the binary—zero runtime CPU cycles!",
          "zh": "`273` 直接折叠进二进制，运行时零 CPU 开销！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "const",
            "v": "immutable by default"
          }
        ],
        "out": [
          "id=42 freezing=273K"
        ],
        "explain": {
          "hu": "Alapból minden változót jelölj `const`-nak, hacsak nem kell módosítani.",
          "en": "Default to `const` for every local variable unless mutation is required.",
          "zh": "默认给所有无需修改的变量加上 `const`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért véd a hibáktól az `int x{3.14};` forma az `int x = 3.14;` helyett?",
        "en": "Why does `int x{3.14};` catch bugs that `int x = 3.14;` silently allows?",
        "zh": "为什么 `int x{3.14};` 能捕获 `int x = 3.14;` 放过的缺陷？"
      },
      "opts": [
        {
          "hu": "A `{}` inicializálás tiltja az adatvesztéssel járó szűkítő (narrowing) konverziót",
          "en": "Brace initialization forbids lossy narrowing conversions at compile time",
          "zh": "花括号初始化在编译期禁止丢失精度的窄化转换"
        },
        {
          "hu": "Kerekíti 4-re a számot",
          "en": "Rounds up to 4",
          "zh": "自动四舍五入为 4"
        },
        {
          "hu": "Heap-en foglalja az `int`-et",
          "en": "Allocates the `int` on the heap",
          "zh": "在堆上分配 `int`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A szűkítő konverziók tiltása számos csendes numerikus és túlcsordulási bugot megelőz.",
        "en": "Disallowing narrowing catches silent precision loss and sign-conversion bugs early.",
        "zh": "禁止窄化转换可在编译期拦截大量静默精度丢失与符号转换漏洞。"
      }
    }
  },
  {
    "id": "cpp-03",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Referenciák (`const T&`) és `std::string_view`",
      "en": "References (`const T&`) & `std::string_view`",
      "zh": "常量引用 (`const T&`) 与 `std::string_view`"
    },
    "summary": {
      "hu": "Felesleges másolások elkerülése nem-tulajdonló nézetekkel.",
      "en": "Eliminate unnecessary heap copies with `const T&` and `std::string_view`.",
      "zh": "利用 `const T&` 与 `std::string_view` 彻底消除不必要的堆拷贝。"
    },
    "agenticNote": {
      "hu": "Soha ne adj vissza `std::string_view`-t lokális `std::string`-re — dangling view (UB)! Csak bemeneti paraméternek használd biztonsággal.",
      "en": "Never return a `std::string_view` pointing to a destroyed local `std::string`—that causes UB!",
      "zh": "切勿返回指向局部已销毁 `std::string` 的 `std::string_view`，否则触发悬垂未定义行为！"
    },
    "code": "#include <print>\n#include <string_view>\n\nvoid log_tag(std::string_view tag) {\n    std::println(\"[{}] len={}\", tag, tag.size());\n}\n\nint main() {\n    log_tag(\"mcp-router\");\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "tag",
            "v": "{ptr, len} (16B register)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::string_view` csupán egy mutató + hossz pár: másolás nélkül fogad `std::string`-et és C-literált is.",
          "en": "`std::string_view` is just `{ptr, len}`—accepts both `std::string` and literals with zero copies.",
          "zh": "`std::string_view` 仅含指针与长度，零拷贝兼容 `std::string` 和字面量。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "allocs",
            "v": "0 heap allocs"
          }
        ],
        "out": [
          "[mcp-router] len=10"
        ],
        "explain": {
          "hu": "Nulla `new` / `malloc` hívás a függvényhívás közben.",
          "en": "Zero heap allocations across the call boundary.",
          "zh": "函数调用边界零堆分配。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "lifetime",
            "v": "literal outlives call"
          }
        ],
        "out": [
          "[mcp-router] len=10"
        ],
        "explain": {
          "hu": "A string literál statikus élettartamú, így teljesen biztonságos.",
          "en": "The string literal has static storage duration, keeping the view valid.",
          "zh": "字符串字面量拥有静态生命周期，视图绝对安全。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor okoz undefined behavior-t egy `std::string_view`?",
        "en": "When does a `std::string_view` cause undefined behavior?",
        "zh": "什么情况下 `std::string_view` 会导致未定义行为？"
      },
      "opts": [
        {
          "hu": "Ha tovább él, mint az a `std::string` puffer, amelyre mutat (dangling view)",
          "en": "When it outlives the underlying `std::string` buffer it points to (dangling view)",
          "zh": "当它的生命周期超过底层 `std::string` 缓冲区时（悬垂视图）"
        },
        {
          "hu": "Ha üres stringre mutat",
          "en": "When pointing to an empty string",
          "zh": "指向空字符串时"
        },
        {
          "hu": "Ha `constexpr` kontextusban használjuk",
          "en": "When used in `constexpr`",
          "zh": "在 `constexpr` 中使用时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::string_view` nem tulajdonolja a memóriát — kiváló paramétertípus, de visszatérési értéknél általában `std::string`-et adj vissza.",
        "en": "`std::string_view` is non-owning: great for parameters, but return owning `std::string` when constructing new text.",
        "zh": "`std::string_view` 不拥有内存，适合作为只读入参；构造新文本应返回拥有所有权的 `std::string`。"
      }
    }
  },
  {
    "id": "cpp-04",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`std::vector`, `reserve()` és `std::span`",
      "en": "`std::vector`, `reserve()` & `std::span`",
      "zh": "`std::vector`、`reserve()` 与 `std::span`"
    },
    "summary": {
      "hu": "Folytonos, gyorsítótár-barát memória és határ-tudatos szeletnézet.",
      "en": "Contiguous cache-friendly memory and bounds-aware views with `std::span`.",
      "zh": "缓存友好的连续内存容器与携带长度边界的 `std::span` 视图。"
    },
    "agenticNote": {
      "hu": "Használj `std::span<const int>` paramétert nyers `(const int* ptr, size_t len)` helyett — elkerüli a puffer-túlolvasást!",
      "en": "Accept `std::span<const int>` instead of raw `(const int* ptr, size_t n)` to eliminate buffer-overread bugs!",
      "zh": "用 `std::span<const int>` 取代裸 `(const int*, size_t)` 传参，杜绝缓冲区越界！"
    },
    "code": "#include <print>\n#include <span>\n#include <vector>\n\nint sum(std::span<const int> xs) {\n    int total = 0;\n    for (int x : xs) total += x;\n    return total;\n}\n\nint main() {\n    std::vector<int> v;\n    v.reserve(3);\n    v.push_back(-7); v.push_back(-2); v.push_back(9);\n    std::println(\"sum={}\", sum(v));\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "param",
            "v": "std::span<const int>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::span` elfogad `std::vector`-t, `std::array`-t és C-tömböt is másolás nélkül.",
          "en": "`std::span` views any contiguous `vector`, `array`, or C-array without copying.",
          "zh": "`std::span` 零拷贝兼容 `vector`、`array` 与原生数组。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "reserve(3)",
            "v": "single allocation"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `v.reserve(3)` megelőzi a felesleges újrafoglalásokat `push_back` közben.",
          "en": "`v.reserve(3)` guarantees a single heap allocation with zero reallocations.",
          "zh": "`v.reserve(3)` 确保只分配一次堆内存，避免扩容拷贝。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "sum",
            "v": "0"
          }
        ],
        "out": [
          "sum=0"
        ],
        "explain": {
          "hu": "Folytonos L1-cache-barát bejárás teljes sebességgel.",
          "en": "Cache-friendly contiguous loop at full native speed.",
          "zh": "完全贴合 L1 缓存行的高速遍历。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `std::span<const T>` a nyers `(const T*, size_t)` pointer-párnál?",
        "en": "Why is `std::span<const T>` safer than passing a raw `(const T*, size_t)` pointer pair?",
        "zh": "为什么 `std::span<const T>` 比裸指针加长度对 `(const T*, size_t)` 更安全？"
      },
      "opts": [
        {
          "hu": "Egyetlen objektumban tartja össze a címet és a pontos hosszt, így nem cserélhető fel vagy rontható el",
          "en": "Bundles pointer and exact length together so callers cannot pass a mismatched size",
          "zh": "将指针与精确长度绑定为一体，防止调用方传入错配长度"
        },
        {
          "hu": "Automatikusan lemásolja a tömböt",
          "en": "Deep-copies the array automatically",
          "zh": "自动深拷贝数组"
        },
        {
          "hu": "Lassabb, de garbage-collected",
          "en": "Garbage-collected wrapper",
          "zh": "带垃圾回收的包装器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::span` a modern C++20/23 szabványos nem-tulajdonló tömbnézete.",
        "en": "`std::span` is modern C++'s standard non-owning contiguous slice view.",
        "zh": "`std::span` 是现代 C++ 标准的非拥有连续切片视图。"
      }
    }
  },
  {
    "id": "cpp-05",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Struct-ok, `enum class` és strukturált kötés",
      "en": "Structs, `enum class` & Structured Bindings",
      "zh": "结构体、`enum class` 与结构化绑定"
    },
    "summary": {
      "hu": "Típusos enumerációk és tiszta `auto [name, temp] = ...` kicsomagolás.",
      "en": "Scoped `enum class` safety and clean `auto [name, temp]` unpacking.",
      "zh": "强类型作用域枚举与简洁的 `auto [name, temp]` 解包。"
    },
    "agenticNote": {
      "hu": "A `switch` egy `enum class`-on `-Wswitch` figyelmeztetéssel lebuktatja, ha az ágens elfelejtett kezelni egy új állapotot!",
      "en": "Switching on an `enum class` with `-Wswitch` catches unhandled states at compile time!",
      "zh": "配合 `-Wswitch` 对 `enum class` 做 `switch`，能在编译期揪出遗漏的状态分支！"
    },
    "code": "#include <print>\n#include <string>\n\nenum class Status { Online, Offline };\nstruct Reading { std::string name; int temp; };\n\nint main() {\n    Reading r{\"Park\", -2};\n    const auto& [name, temp] = r;\n    std::println(\"{} -> {}C\", name, temp);\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "enum class",
            "v": "scoped & strongly typed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `enum class` nem konvertálódik implicit `int`-té és nem szennyezi a névteret.",
          "en": "`enum class` avoids implicit `int` conversions and namespace pollution.",
          "zh": "`enum class` 杜绝隐式转 `int` 且不污染外层命名空间。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "binding",
            "v": "const auto& [name, temp]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `const auto&` másolás nélkül csomagolja ki a két mezőt.",
          "en": "`const auto&` unpacks both fields with zero string copying.",
          "zh": "`const auto&` 零拷贝解包两个字段。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "out",
            "v": "Park -> -2C"
          }
        ],
        "out": [
          "Park -> -2C"
        ],
        "explain": {
          "hu": "Modern, olvasható C++ adatkezelés.",
          "en": "Clean, expressive modern C++.",
          "zh": "现代且高可读性的 C++ 风格。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `const auto& [k, v] : map` az `auto [k, v] : map` helyett egy ciklusban?",
        "en": "Why prefer `for (const auto& [k, v] : map)` over `for (auto [k, v] : map)`?",
        "zh": "循环遍历 map 时为何应写 `const auto& [k, v]` 而非 `auto [k, v]`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a kulcs és érték minden iterációban történő felesleges mélymásolását",
          "en": "Avoids deep-copying every key and value on each iteration",
          "zh": "避免每次迭代对键值执行无谓深拷贝"
        },
        {
          "hu": "Csak `const auto&` fordul le",
          "en": "Only `const auto&` compiles",
          "zh": "只有 `const auto&` 能编译"
        },
        {
          "hu": "Rendezi a map elemeit",
          "en": "Sorts the map entries",
          "zh": "自动对 map 排序"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nagy string- vagy vektor-értékeknél az érték szerinti másolás komoly teljesítményvesztést okoz.",
        "en": "Binding by `const auto&` keeps iteration zero-copy.",
        "zh": "按常量引用绑定保持循环零拷贝。"
      }
    }
  },
  {
    "id": "cpp-06",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`std::optional<T>`: `std::nullopt` vs valódi `0°C`",
      "en": "`std::optional<T>`: `std::nullopt` vs Real `0°C`",
      "zh": "`std::optional<T>`：精准区分 `std::nullopt` 与 `0°C`"
    },
    "summary": {
      "hu": "Típusos opcionális értékek nyers `nullptr` vagy mágikus `-999` jelzőszámok nélkül.",
      "en": "Value-semantic optionals replacing raw `nullptr` and magic `-999` sentinels.",
      "zh": "值语义可选类型，彻底告别裸 `nullptr` 与魔法值 `-999`。"
    },
    "agenticNote": {
      "hu": "Mindig ellenőrizd `if (t.has_value())` vagy `.value_or(...)`-ral — sose hívj ellenőrizetlen `*t`-t üres optional-ön (UB)!",
      "en": "Always check `t.has_value()` before `*t`—dereferencing an empty `std::optional` is UB!",
      "zh": "解引用 `*t` 前务必先检查 `t.has_value()`，对空 optional 解引用是未定义行为！"
    },
    "code": "#include <optional>\n#include <print>\n#include <string_view>\n\nvoid show(std::string_view name, std::optional<int> temp) {\n    if (!temp.has_value()) {\n        std::println(\"{}: OFFLINE\", name);\n        return;\n    }\n    std::println(\"{}: {}C\", name, *temp);\n}\n\nint main() {\n    show(\"Hill\", 0);\n    show(\"Lake\", std::nullopt);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "guard",
            "v": "!temp.has_value()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `has_value()` megkülönbözteti a hiányzó értéket (`std::nullopt`) a valódi `0`-tól.",
          "en": "`has_value()` separates `std::nullopt` cleanly from `0`.",
          "zh": "`has_value()` 将 `std::nullopt` 与真实 `0` 彻底分离。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "Hill",
            "v": "optional(0) -> has_value=true"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A `0` érték jelen van (`has_value() == true`), ezért `Hill: 0C` jelenik meg!",
          "en": "`0` is present (`has_value() == true`), printing `Hill: 0C`!",
          "zh": "`0` 存在（`has_value() == true`），准确输出 `Hill: 0C`！"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "Lake",
            "v": "std::nullopt -> OFFLINE"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "Nulla heap-allokáció: a `std::optional<int>` a stacken él!",
          "en": "Zero heap allocation: `std::optional<int>` lives directly on the stack!",
          "zh": "零堆分配：`std::optional<int>` 直接存储在栈上！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség `*opt` és `opt.value()` között, ha `opt == std::nullopt`?",
        "en": "What is the difference between `*opt` and `opt.value()` when `opt == std::nullopt`?",
        "zh": "当 `opt == std::nullopt` 时，`*opt` 与 `opt.value()` 有何区别？"
      },
      "opts": [
        {
          "hu": "A `*opt` undefined behavior (UB), míg `opt.value()` ellenőrzött `std::bad_optional_access` kivételt dob",
          "en": "`*opt` is undefined behavior, whereas `opt.value()` throws `std::bad_optional_access`",
          "zh": "`*opt` 触发未定义行为，而 `opt.value()` 会安全抛出 `std::bad_optional_access` 异常"
        },
        {
          "hu": "Mindkettő 0-t ad vissza",
          "en": "Both return 0",
          "zh": "两者都返回 0"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig védd `if (opt)`-tal `*opt`-ot, vagy használj `.value()` / C++23 `.and_then()` / `.transform()` láncolást.",
        "en": "Guard `*opt` with `if (opt)`, or use C++23 monadic `.transform()`/`.and_then()`.",
        "zh": "用 `if (opt)` 守卫 `*opt`，或使用 C++23 单子链 `.transform()`/`.and_then()`。"
      }
    }
  },
  {
    "id": "cpp-07",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "C++23 `std::expected<T, E>`: Kivételmentes hibakezelés",
      "en": "C++23 `std::expected<T, E>` Error Handling",
      "zh": "C++23 `std::expected<T, E>` 零异常错误处理"
    },
    "summary": {
      "hu": "Rust `Result`-szerű érték-alapú hibavisszaadás teljes típusbiztonsággal.",
      "en": "Rust-style value-based error handling natively in C++23.",
      "zh": "原生 C++23 提供的类似 Rust `Result` 的值语义错误处理。"
    },
    "agenticNote": {
      "hu": "A `std::expected<T, E>` expliciten dokumentálja a hibákat a függvény szignatúrájában — tökéletes AI kódgeneráláshoz és inference motorokhoz.",
      "en": "`std::expected<T, E>` puts failure modes directly in the signature—ideal for inference engines and agents.",
      "zh": "`std::expected<T, E>` 将失败路径直接写入函数签名，非常适合推理引擎与智能体代码。"
    },
    "code": "#include <expected>\n#include <print>\n#include <string>\n\nstd::expected<int, std::string> parse_port(int p) {\n    if (p < 1 || p > 65535) return std::unexpected(\"port out of range\");\n    return p;\n}\n\nint main() {\n    auto res = parse_port(4203);\n    if (res) std::println(\"port={}\", *res);\n    else std::println(\"err={}\", res.error());\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "return",
            "v": "std::expected<int, string>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az érték vagy egy érvényes `int`, vagy egy `std::unexpected` hibaüzenet.",
          "en": "Holds either a valid `int` or a `std::unexpected` error value.",
          "zh": "返回值要么是合法 `int`，要么是 `std::unexpected` 错误。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "res",
            "v": "has_value (4203)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nincs drága stack-unwinding kivétel a normál hibautakon.",
          "en": "No exception stack-unwinding cost on expected failure paths.",
          "zh": "常规错误路径零异常栈展开开销。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "out",
            "v": "port=4203"
          }
        ],
        "out": [
          "port=4203"
        ],
        "explain": {
          "hu": "Támogatja a `.and_then()` és `.or_else()` monadikus láncolást is.",
          "en": "Supports C++23 monadic `.and_then()` and `.or_else()` chaining.",
          "zh": "原生支持 C++23 单子式 `.and_then()` 与 `.or_else()` 链式调用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan adsz vissza hibát egy `std::expected<int, std::string>` függvényből C++23-ban?",
        "en": "How do you return an error value from a `std::expected<int, std::string>` function in C++23?",
        "zh": "在 C++23 的 `std::expected<int, std::string>` 函数中如何返回错误？"
      },
      "opts": [
        {
          "hu": "`return std::unexpected(\"bad input\");`",
          "en": "`return std::unexpected(\"bad input\");`",
          "zh": "`return std::unexpected(\"bad input\");`"
        },
        {
          "hu": "`return std::nullopt;`",
          "en": "`return std::nullopt;`",
          "zh": "`return std::nullopt;`"
        },
        {
          "hu": "`return nullptr;`",
          "en": "`return nullptr;`",
          "zh": "`return nullptr;`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::unexpected(...)` jelzi a fordítónak, hogy a hibaágat (`E`) építjük fel.",
        "en": "`std::unexpected(...)` constructs the error branch unambiguously.",
        "zh": "`std::unexpected(...)` 明确构造错误分支。"
      }
    }
  },
  {
    "id": "cpp-08",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Lambdák és `std::ranges` csővezetékek",
      "en": "Lambdas & `std::ranges` Pipelines",
      "zh": "Lambda 表达式与 `std::ranges` 管道"
    },
    "summary": {
      "hu": "Lusta adattranszformáció `|` operátorral (`views::filter`, `views::transform`).",
      "en": "Lazy, composable `|` pipelines with `std::views::filter` and `transform`.",
      "zh": "借助 `|` 管道运算符组合惰性 `views::filter` 与 `views::transform`。"
    },
    "agenticNote": {
      "hu": "A `std::ranges` lusta nézetei 0 köztes `std::vector`-t allokálnak — tiszta és villámgyors.",
      "en": "`std::ranges` views allocate zero intermediate vectors while remaining crystal clear.",
      "zh": "`std::ranges` 惰性视图在保持高可读性的同时做到零中间容器分配。"
    },
    "code": "#include <print>\n#include <ranges>\n#include <vector>\n\nint main() {\n    std::vector<int> vals{-7, 0, 5, -2};\n    auto freezing = vals | std::views::filter([](int t) { return t <= 0; });\n    for (int t : freezing) std::print(\"{} \", t);\n    std::println(\"\");\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "pipeline",
            "v": "lazy filter view"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `views::filter` nem másolja át az elemeket — csak iteráláskor értékeli a lambdát.",
          "en": "`views::filter` allocates nothing; it evaluates the predicate lazily during iteration.",
          "zh": "`views::filter` 不分配内存，仅在迭代时按需计算谓词。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "matched",
            "v": "-7, 0, -2"
          }
        ],
        "out": [
          "-7 0 -2 "
        ],
        "explain": {
          "hu": "A `0` is fagyáspont, így pontosan bekerül a kimenetbe.",
          "en": "`0` satisfies `t <= 0` and stays included.",
          "zh": "`0` 满足 `t <= 0` 被准确保留。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "allocs",
            "v": "0 extra heap allocs"
          }
        ],
        "out": [
          "-7 0 -2 "
        ],
        "explain": {
          "hu": "A fordító egyetlen szoros gépi ciklusba optimalizálja az egész csővezetéket.",
          "en": "The optimizer fuses the pipeline into a single tight machine loop.",
          "zh": "编译器会将整条管道融合优化为紧凑的原生循环。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Foglal-e új heap memóriát a `vals | std::views::filter(pred)` kifejezés?",
        "en": "Does `vals | std::views::filter(pred)` allocate a new heap vector?",
        "zh": "`vals | std::views::filter(pred)` 会分配新的堆内存容器吗？"
      },
      "opts": [
        {
          "hu": "Nem, ez egy lusta, O(1) méretű nézet (view), amely bejáráskor szűr",
          "en": "No, it is a lazy O(1) view evaluated on the fly during iteration",
          "zh": "不会，它是一个 O(1) 大小的惰性视图，在遍历时即时过滤"
        },
        {
          "hu": "Igen, mindig másolja az egész vektort",
          "en": "Yes, it always copies the entire vector",
          "zh": "会，总是复制整个向量"
        },
        {
          "hu": "Igen, csak 100 elem fölött",
          "en": "Only above 100 elements",
          "zh": "仅在超过 100 个元素时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a C++ zero-overhead absztrakció lényege: magas szintű kifejezőerő, kézzel írt ciklus sebességével.",
        "en": "That is C++'s zero-overhead principle: expressive pipelines at hand-tuned loop speed.",
        "zh": "这正是 C++ 零开销抽象的精髓：高层表达力与手写循环同等速度。"
      }
    }
  },
  {
    "id": "cpp-09",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Asszociatív tárolók: `std::unordered_map` és `contains`",
      "en": "`std::unordered_map` & `.contains()`",
      "zh": "哈希表 `std::unordered_map` 与 `.contains()`"
    },
    "summary": {
      "hu": "O(1) keresés `find()`/`contains()`-szel — miért kerüld olvasásnál a `map[key]` operátort!",
      "en": "O(1) lookups with `.find()`/`.contains()`—never read via `map[key]` accidentally!",
      "zh": "用 `.find()` 与 `.contains()` 实现 O(1) 查询，避免误用 `map[key]` 意外插入默认值！"
    },
    "agenticNote": {
      "hu": "A `temps[\"Lake\"]` olvasása C++-ban titokban BESZÚRJA a `{\"Lake\": 0}` párt! Mindig `find()`-ot használj!",
      "en": "Reading `temps[\"Lake\"]` silently INSERTS `{\"Lake\": 0}` into the map! Always use `.find()`!",
      "zh": "在 C++ 中读取 `temps[\"Lake\"]` 会静默插入 `{\"Lake\": 0}`！只读查询务必用 `.find()`！"
    },
    "code": "#include <print>\n#include <string>\n#include <unordered_map>\n\nint main() {\n    std::unordered_map<std::string, int> temps{{\"Hill\", 0}, {\"Park\", -2}};\n    if (auto it = temps.find(\"Lake\"); it != temps.end()) {\n        std::println(\"Lake={}C\", it->second);\n    } else {\n        std::println(\"Lake: OFFLINE (size still {})\", temps.size());\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "size",
            "v": "2 (Hill:0, Park:-2)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `temps` csak két aktív állomást tartalmaz.",
          "en": "`temps` currently holds 2 online stations.",
          "zh": "`temps` 中仅有两个在线站点。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "find('Lake')",
            "v": "temps.end()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.find()` nem módosítja a map-et, ellentétben a `temps[\"Lake\"]`-kel!",
          "en": "`.find()` never mutates the map, unlike `temps[\"Lake\"]`!",
          "zh": "`.find()` 绝不修改哈希表，避免了 `temps[\"Lake\"]` 的静默插入陷阱！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "size",
            "v": "2 (unpolluted)"
          }
        ],
        "out": [
          "Lake: OFFLINE (size still 2)"
        ],
        "explain": {
          "hu": "A map mérete 2 maradt — nincs hamis `Lake: 0` bejegyzés.",
          "en": "Map size stays 2 with zero phantom `Lake: 0` entries.",
          "zh": "哈希表大小仍为 2，没有被虚假的 `Lake: 0` 污染。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a rejtett mellékhatása a `int t = temps[\"Lake\"];` sornak, ha `\"Lake\"` nincs a `std::unordered_map`-ben?",
        "en": "What hidden side effect occurs with `int t = temps[\"Lake\"];` when `\"Lake\"` is missing?",
        "zh": "当 `\"Lake\"` 不存在时，执行 `int t = temps[\"Lake\"];` 有什么隐藏副作用？"
      },
      "opts": [
        {
          "hu": "Beszúrja a `{\"Lake\", 0}` elemet a map-be és `0`-t ad vissza!",
          "en": "It silently inserts `{\"Lake\", 0}` into the map and returns `0`!",
          "zh": "静默向 map 插入 `{\"Lake\", 0}` 并返回 `0`！"
        },
        {
          "hu": "Kivételt dob",
          "en": "Throws `std::out_of_range`",
          "zh": "抛出 `std::out_of_range`"
        },
        {
          "hu": "Visszaadja a `std::nullopt`-ot",
          "en": "Returns `std::nullopt`",
          "zh": "返回 `std::nullopt`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Olvasáshoz mindig `.find()`, `.contains()` vagy `.at()` használandó.",
        "en": "Use `.find()`, `.contains()`, or `.at()` for read-only lookups.",
        "zh": "只读查找应始终使用 `.find()`、`.contains()` 或 `.at()`。"
      }
    }
  },
  {
    "id": "cpp-10",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Fájlrendszer: `std::filesystem` és útvonal-biztonság",
      "en": "`std::filesystem` & Path Containment",
      "zh": "`std::filesystem` 与路径边界安全"
    },
    "summary": {
      "hu": "Platformfüggetlen könyvtárkezelés és `weakly_canonical` path-traversal védelem.",
      "en": "Cross-platform paths with `weakly_canonical` defense against `../` escapes.",
      "zh": "跨平台路径管理及基于 `weakly_canonical` 的路径穿越防御。"
    },
    "agenticNote": {
      "hu": "C++ MCP szervereknél mindig `std::filesystem::weakly_canonical` után ellenőrizd a gyökérkönyvtár-prefixet!",
      "en": "In C++ MCP file tools, canonicalize with `weakly_canonical` before checking root containment!",
      "zh": "C++ MCP 文件工具中必须先执行 `weakly_canonical` 再校验根目录前缀！"
    },
    "code": "#include <filesystem>\n#include <print>\n\nnamespace fs = std::filesystem;\n\nint main() {\n    fs::path root = fs::weakly_canonical(\"/workspace\");\n    fs::path target = fs::weakly_canonical(root / \"src/main.cpp\");\n    bool inside = target.string().starts_with(root.string());\n    std::println(\"target={} inside={}\", target.filename().string(), inside);\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "root",
            "v": "/workspace"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `weakly_canonical` feloldja a `..` és symlink szakaszokat még nem létező végfájl esetén is.",
          "en": "`weakly_canonical` resolves `..` and symlinks even if the final file doesn't exist yet.",
          "zh": "`weakly_canonical` 可规范化 `..` 与符号链接，即使目标文件尚未创建。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "starts_with",
            "v": "C++20 std::string"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Élesben komponensenként (`lexically_relative`) ellenőrizd, hogy ne csússzon át `/workspace2` sem!",
          "en": "In production, compare path components (`lexically_relative`) so `/workspace2` can't fool prefix checks!",
          "zh": "生产环境应按路径组件（`lexically_relative`）比对，防止 `/workspace2` 绕过前缀检查！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "inside",
            "v": "true"
          }
        ],
        "out": [
          "target=main.cpp inside=true"
        ],
        "explain": {
          "hu": "Hordozható fájlkezelés Windows, macOS és Linux rendszereken egyaránt.",
          "en": "Portable filesystem handling across Windows, macOS, and Linux.",
          "zh": "一套代码跨 Windows、macOS、Linux 无缝运行。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `lexically_relative` komponenst is ellenőrizni puszta string `starts_with` helyett?",
        "en": "Why check path components (`lexically_relative`) rather than only `starts_with(\"/work\")`?",
        "zh": "为什么校验沙箱目录应按路径组件而非单纯 `starts_with(\"/work\")`？"
      },
      "opts": [
        {
          "hu": "Mert a `/work-secret/key` string is `\"/work\"`-kel kezdődik, noha a gyökérkönyvtáron KÍVÜL van!",
          "en": "Because `/work-secret/key` starts with `\"/work\"` even though it is OUTSIDE `/work`!",
          "zh": "因为 `/work-secret/key` 也以 `\"/work\"` 开头，但实际已逃出目录外！"
        },
        {
          "hu": "Mert a `starts_with` nem létezik C++23-ban",
          "en": "`starts_with` doesn't exist in C++23",
          "zh": "C++23 没有 `starts_with`"
        },
        {
          "hu": "Mert lassabb",
          "en": "Because it is slower",
          "zh": "因为它更慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A klasszikus sibling-directory bypass elkerüléséhez mindig könyvtár-komponensenként vagy záró elválasztóval ellenőrizz.",
        "en": "Component-wise containment blocks the classic sibling-directory prefix bypass.",
        "zh": "按路径组件比对可彻底封堵经典的同级目录前缀绕过漏洞。"
      }
    }
  },
  {
    "id": "cpp-11",
    "num": 11,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "RAII: Determinisztikus erőforrás-kezelés",
      "en": "RAII: Deterministic Resource Management",
      "zh": "RAII：确定性资源管理"
    },
    "summary": {
      "hu": "A C++ szuperereje: konstruktor foglal, destruktor garantáltan felszabadít.",
      "en": "C++'s superpower: acquire in constructor, release deterministically in destructor.",
      "zh": "C++ 的核心超能力：构造时获取资源，析构时必然确定性释放。"
    },
    "agenticNote": {
      "hu": "A RAII miatt C++-ban sose felejtődik nyitva fájl, mutex vagy GPU puffer kivétel vagy korai `return` esetén sem!",
      "en": "RAII guarantees files, mutexes, and GPU buffers never leak even on early returns or exceptions!",
      "zh": "RAII 保证无论提前返回还是抛出异常，文件、互斥锁与 GPU 缓冲绝不泄漏！"
    },
    "code": "#include <print>\n\nstruct ScopeGuard {\n    const char* name;\n    ScopeGuard(const char* n) : name(n) { std::println(\"acquire {}\", name); }\n    ~ScopeGuard() { std::println(\"release {}\", name); }\n};\n\nint main() {\n    ScopeGuard g{\"gpu_tensor\"};\n    std::println(\"running inference...\");\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "ctor",
            "v": "acquire gpu_tensor"
          }
        ],
        "out": [
          "acquire gpu_tensor"
        ],
        "explain": {
          "hu": "A `g` létrehozásakor lefut a konstruktor és lefoglalja az erőforrást.",
          "en": "Constructing `g` acquires the resource immediately.",
          "zh": "构造 `g` 时立即获取资源。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "scope",
            "v": "active"
          }
        ],
        "out": [
          "acquire gpu_tensor",
          "running inference..."
        ],
        "explain": {
          "hu": "A munka lefut; még ha kivétel is jönne, a stack letekerése meghívja a destruktort.",
          "en": "Even if an exception threw here, stack unwinding invokes `~ScopeGuard()`.",
          "zh": "即使此处抛出异常，栈展开也会确保调用析构函数。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "dtor",
            "v": "release gpu_tensor"
          }
        ],
        "out": [
          "acquire gpu_tensor",
          "running inference...",
          "release gpu_tensor"
        ],
        "explain": {
          "hu": "A blokk végén a `~ScopeGuard()` determinisztikusan, GC szünet nélkül felszabadít.",
          "en": "At scope exit `~ScopeGuard()` releases deterministically with zero GC pause.",
          "zh": "离开作用域瞬间确定性释放，零 GC 停顿。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a RAII (Resource Acquisition Is Initialization) elv C++-ban?",
        "en": "What does RAII (Resource Acquisition Is Initialization) guarantee in C++?",
        "zh": "C++ 中的 RAII 原则保证了什么？"
      },
      "opts": [
        {
          "hu": "Az erőforrás automatikusan és determinisztikusan felszabadul, amint a tulajdonló objektum kimegy a hatókörből",
          "en": "Resources are automatically and deterministically released when the owning object leaves scope",
          "zh": "当拥有对象离开作用域时，资源会被自动且确定性地释放"
        },
        {
          "hu": "Egy háttér garbage collector 5 másodpercenként takarít",
          "en": "A background GC runs every 5 seconds",
          "zh": "后台 GC 每 5 秒清理一次"
        },
        {
          "hu": "Nincs szükség destruktorra",
          "en": "Destructors are never called",
          "zh": "永远不调用析构函数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A RAII az alapja a `std::unique_ptr`, `std::lock_guard`, `std::ifstream` és `std::jthread` osztályoknak is.",
        "en": "RAII underpins `std::unique_ptr`, `std::lock_guard`, `std::ifstream`, and `std::jthread`.",
        "zh": "RAII 是智能指针、锁守卫、文件流与 `std::jthread` 的共同基石。"
      }
    }
  },
  {
    "id": "cpp-12",
    "num": 12,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "`std::unique_ptr` és `std::make_unique` (Nincs nyers `new`/`delete`!)",
      "en": "`std::unique_ptr` & `std::make_unique`",
      "zh": "`std::unique_ptr` 与 `std::make_unique`（告别裸 `new`/`delete`）"
    },
    "summary": {
      "hu": "Kizárólagos tulajdonlás nulla futásidejű többletköltséggel és `std::move` átadással.",
      "en": "Exclusive ownership at zero runtime overhead with explicit `std::move` transfer.",
      "zh": "零运行时开销的独占所有权，配合 `std::move` 显式移交。"
    },
    "agenticNote": {
      "hu": "Modern C++ `AGENTS.md` aranyszabály: tilos a nyers `new`/`delete` — használj `std::make_unique` értékeket!",
      "en": "Modern C++ `AGENTS.md` golden rule: ban raw `new`/`delete`—always use `std::make_unique`!",
      "zh": "现代 C++ `AGENTS.md` 铁律：禁止裸 `new`/`delete`，一律使用 `std::make_unique`！"
    },
    "code": "#include <memory>\n#include <print>\n#include <utility>\n\nstruct Model { int layers; };\n\nint main() {\n    auto m1 = std::make_unique<Model>(32);\n    auto m2 = std::move(m1);\n    std::println(\"m1_null={} m2_layers={}\", m1 == nullptr, m2->layers);\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "m1",
            "v": "unique_ptr<Model>(32)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::make_unique` kivételbiztosan lefoglalja és becsomagolja az objektumot.",
          "en": "`std::make_unique` allocates and wraps ownership exception-safely.",
          "zh": "`std::make_unique` 异常安全地分配并托管对象。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "m1",
            "v": "nullptr"
          },
          {
            "k": "m2",
            "v": "owns Model(32)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `unique_ptr` nem másolható — csak explicit `std::move`-val ruházható át a tulajdonjog.",
          "en": "`unique_ptr` cannot be copied; ownership transfers explicitly via `std::move`.",
          "zh": "`unique_ptr` 禁止拷贝，仅可通过 `std::move` 显式转移所有权。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "cleanup",
            "v": "auto-freed when m2 exits"
          }
        ],
        "out": [
          "m1_null=true m2_layers=32"
        ],
        "explain": {
          "hu": "Nulla memóriaszivárgás, nulla dupla felszabadítás (double free).",
          "en": "Zero leaks and zero double-free bugs.",
          "zh": "彻底杜绝内存泄漏与二次释放。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mekkora a futásidejű méretbeli többletköltsége az alapértelmezett `std::unique_ptr<T>`-nek egy nyers `T*` mutatóhoz képest?",
        "en": "What is the size overhead of default `std::unique_ptr<T>` compared to a raw `T*`?",
        "zh": "默认 `std::unique_ptr<T>` 相比裸指针 `T*` 增加了多少空间开销？"
      },
      "opts": [
        {
          "hu": "0 bájt — pontosan akkora, mint egy nyers mutató!",
          "en": "0 bytes—identical size to a raw pointer!",
          "zh": "0 字节——与裸指针大小完全一致！"
        },
        {
          "hu": "32 bájt referencia-számláló",
          "en": "32 bytes for reference counting",
          "zh": "32 字节引用计数"
        },
        {
          "hu": "128 bájt",
          "en": "128 bytes",
          "zh": "128 字节"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::unique_ptr` tökéletes példa a zero-cost absztrakcióra: `sizeof(unique_ptr<T>) == sizeof(T*)`.",
        "en": "`std::unique_ptr` is pure zero-overhead safety: `sizeof(unique_ptr<T>) == sizeof(T*)`.",
        "zh": "`std::unique_ptr` 是零开销安全的典范：大小与裸指针完全相同。"
      }
    }
  },
  {
    "id": "cpp-13",
    "num": 13,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "`std::shared_ptr` és `std::weak_ptr` (Ciklusok ellen)",
      "en": "`std::shared_ptr` & `std::weak_ptr`",
      "zh": "`std::shared_ptr` 与打破循环引用的 `std::weak_ptr`"
    },
    "summary": {
      "hu": "Megosztott élettartam atomi referenciaszámlálóval és gyenge megfigyelő hivatkozások.",
      "en": "Shared atomic ownership and non-owning `weak_ptr` cycle breakers.",
      "zh": "原子引用计数共享所有权与避免循环内存泄漏的 `weak_ptr`。"
    },
    "agenticNote": {
      "hu": "Csak akkor használj `shared_ptr`-t, ha valóban megosztott a tulajdonjog; alapértelmezetten maradj a `unique_ptr`-nél!",
      "en": "Reach for `shared_ptr` only when ownership is genuinely shared; default to `unique_ptr`!",
      "zh": "仅在真正需要共享所有权时使用 `shared_ptr`，默认始终首选 `unique_ptr`！"
    },
    "code": "#include <memory>\n#include <print>\n\nint main() {\n    auto sp = std::make_shared<int>(42);\n    std::weak_ptr<int> wp = sp;\n    if (auto locked = wp.lock()) {\n        std::println(\"val={} use_count={}\", *locked, sp.use_count());\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "make_shared",
            "v": "1 combined alloc"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::make_shared` egyetlen memóriablokkban foglalja a vezérlőblokkot és az objektumot.",
          "en": "`std::make_shared` allocates object + control block together in one allocation.",
          "zh": "`std::make_shared` 将控制块与对象合并在一次堆分配中。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "weak_ptr",
            "v": "does not increment strong count"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `weak_ptr` nem tartja életben az objektumot, így elkerüli a ciklikus memóriaszivárgást.",
          "en": "`weak_ptr` observes without keeping the object alive, breaking reference cycles.",
          "zh": "`weak_ptr` 不增加强引用计数，可打破循环引用泄漏。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "use_count",
            "v": "2 (sp + locked)"
          }
        ],
        "out": [
          "val=42 use_count=2"
        ],
        "explain": {
          "hu": "A `wp.lock()` atomi módon ellenőrzi és biztonságosan előlépteti a hivatkozást.",
          "en": "`wp.lock()` atomically promotes to a temporary `shared_ptr` if still alive.",
          "zh": "`wp.lock()` 原子检查存活并安全提升为临时强引用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen problémát old meg a `std::weak_ptr`?",
        "en": "What bug does `std::weak_ptr` prevent?",
        "zh": "`std::weak_ptr` 主要解决什么问题？"
      },
      "opts": [
        {
          "hu": "Megtöri a kétirányú `shared_ptr` ciklikus hivatkozásokat, amelyek különben sose szabadulnának fel",
          "en": "Breaks cyclic `shared_ptr` references that would otherwise leak forever",
          "zh": "打破会导致永久内存泄漏的 `shared_ptr` 循环引用"
        },
        {
          "hu": "Gyorsítja a lebegőpontos osztást",
          "en": "Speeds up float division",
          "zh": "加速浮点除法"
        },
        {
          "hu": "Kiváltja a `std::vector`-t",
          "en": "Replaces `std::vector`",
          "zh": "取代 `std::vector`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `weak_ptr` nem növeli az erős számlálót, és `.lock()`-kal biztonságosan ellenőrizhető, hogy él-e még az objektum.",
        "en": "`weak_ptr` leaves the strong refcount unchanged and checks liveness safely via `.lock()`.",
        "zh": "`weak_ptr` 不增加强引用计数，并通过 `.lock()` 安全探测对象是否仍存活。"
      }
    }
  },
  {
    "id": "cpp-14",
    "num": 14,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "Move szemantika és Rule of Zero",
      "en": "Move Semantics & The Rule of Zero",
      "zh": "移动语义与零法则 (Rule of Zero)"
    },
    "summary": {
      "hu": "Hagyatkozz a `std::string`, `std::vector` és `unique_ptr` mezőkre — ne írj kézi destruktort!",
      "en": "Compose RAII members so the compiler generates bug-free copy/move/destroy for you.",
      "zh": "组合现成 RAII 成员，让编译器自动生成零缺陷的拷贝、移动与析构函数。"
    },
    "agenticNote": {
      "hu": "A Rule of Zero a legjobb védelem a C++ memória-hibák ellen: minél kevesebb kézi destruktor, annál kevesebb bug.",
      "en": "The Rule of Zero prevents most manual memory bugs: delegate ownership to standard RAII types.",
      "zh": "零法则是防范 C++ 内存缺陷的最高准则：把资源托管给标准库 RAII 类型。"
    },
    "code": "#include <print>\n#include <string>\n#include <utility>\n#include <vector>\n\nstruct AgentDoc {\n    std::string title;\n    std::vector<float> embedding;\n    // Rule of Zero: no custom destructor/copy/move needed!\n};\n\nint main() {\n    AgentDoc a{\"mcp\", {0.9f, 0.1f}};\n    AgentDoc b = std::move(a);\n    std::println(\"moved title={} dims={}\", b.title, b.embedding.size());\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "Rule of Zero",
            "v": "compiler-generated move"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mivel minden mező RAII típusú, a fordító hibátlan, O(1) move műveletet generál.",
          "en": "Because all fields are RAII types, the compiler generates optimal O(1) move operations.",
          "zh": "所有成员均为 RAII 类型，编译器自动生成 O(1) 移动构造。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "std::move(a)",
            "v": "pointer steal (0 copy)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `b` átveszi az `embedding` vektor belső mutatóját másolás nélkül.",
          "en": "`b` steals `a.embedding`'s buffer pointer in O(1) without copying floats.",
          "zh": "`b` 以 O(1) 接管底层指针，零数组元素拷贝。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "b.dims",
            "v": "2"
          }
        ],
        "out": [
          "moved title=mcp dims=2"
        ],
        "explain": {
          "hu": "Tiszta, biztonságos, maximális sebességű objektum-átadás.",
          "en": "Clean, leak-free, zero-copy value transfer.",
          "zh": "清晰、无泄漏、零拷贝的值语义转移。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a Rule of Zero modern C++-ban?",
        "en": "What is the Rule of Zero in modern C++?",
        "zh": "现代 C++ 中的“零法则 (Rule of Zero)”指什么？"
      },
      "opts": [
        {
          "hu": "Ne írj kézi destruktort, másoló vagy mozgató műveletet — tárolj RAII tagokat (`vector`, `unique_ptr`), a fordító mindent legenerál",
          "en": "Write zero custom destructors/copy/move ops by composing RAII members so the compiler generates them",
          "zh": "通过组合 RAII 成员而不手写析构/拷贝/移动函数，由编译器自动生成"
        },
        {
          "hu": "Minden változó legyen 0",
          "en": "Set every variable to 0",
          "zh": "把所有变量设为 0"
        },
        {
          "hu": "Tiltsd le a függvényeket",
          "en": "Write zero functions",
          "zh": "不写函数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Csak alacsony szintű erőforrás-burkoló osztályoknak kell saját Rule of Five implementáció.",
        "en": "Only low-level resource-owning wrappers need custom Rule of Five implementations.",
        "zh": "只有极少数底层资源句柄封装类才需要手写五法则。"
      }
    }
  },
  {
    "id": "cpp-15",
    "num": 15,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "C++20/23 Concepts és `requires` megkötések",
      "en": "C++20/23 Concepts & `requires` Constraints",
      "zh": "C++20/23 概念 (`concept`) 与 `requires` 约束"
    },
    "summary": {
      "hu": "Olvasható, 2-soros sablon-hibaüzenetek 200 soros template fal helyett.",
      "en": "Readable 2-line template diagnostics instead of 200-line template error walls.",
      "zh": "用清晰的两行概念报错取代传统两百行模板报错天书。"
    },
    "agenticNote": {
      "hu": "A `concept` megkötések rövid, pontos fordítási hibákat adnak, amelyeket a C++ ágensek elsőre megértenek és kijavítanak!",
      "en": "`concept` constraints produce crisp compiler diagnostics that C++ agents fix in one turn!",
      "zh": "`concept` 产生的精准编译报错能让 C++ 智能体一轮定位并修复！"
    },
    "code": "#include <concepts>\n#include <print>\n\ntemplate <std::integral T>\nT clamp_temp(T v, T lo, T hi) {\n    return v < lo ? lo : (v > hi ? hi : v);\n}\n\nint main() {\n    std::println(\"clamped={}\", clamp_temp(-25, -20, 40));\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "concept",
            "v": "std::integral T"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::integral` kizárja a stringeket vagy structokat már a hívás helyén.",
          "en": "`std::integral` rejects non-integer types cleanly right at the call site.",
          "zh": "`std::integral` 在调用点即拦截非整型误用。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "eval",
            "v": "-25 < -20 -> -20"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A sablon futásidejű költség nélkül beágyazódik (inline) a gépi kódba.",
          "en": "The template inlines with zero runtime overhead.",
          "zh": "模板零开销直接内联至机器码。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "out",
            "v": "-20"
          }
        ],
        "out": [
          "clamped=-20"
        ],
        "explain": {
          "hu": "Típusbiztos generikus kód kristálytiszta hibajelzésekkel.",
          "en": "Type-safe generic code with crystal-clear error reporting.",
          "zh": "类型安全且报错友好的现代泛型代码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő haszna a C++20/23 `concept` megkötéseknek sablonokon?",
        "en": "What is the main benefit of C++20/23 `concept` constraints on templates?",
        "zh": "C++20/23 模板 `concept` 约束的最大好处是什么？"
      },
      "opts": [
        {
          "hu": "Rövid, érthető fordítási hibákat és tiszta típus-szerződéseket ad a hívás helyén",
          "en": "Gives concise, clear compile-time diagnostics and explicit type contracts at call sites",
          "zh": "在调用点提供简洁清晰的编译报错与明确的类型契约"
        },
        {
          "hu": "Futásidőben ellenőrzi a típusokat",
          "en": "Checks types dynamically at runtime",
          "zh": "在运行时动态检查类型"
        },
        {
          "hu": "Kikapcsolja az optimalizációt",
          "en": "Disables compiler optimization",
          "zh": "关闭编译器优化"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A conceptek véget vetettek a hírhedt többoldalas SFINAE sablon-hibaüzeneteknek.",
        "en": "Concepts ended the era of multi-page cryptic SFINAE template error dumps.",
        "zh": "概念约束彻底终结了晦涩难懂的多页 SFINAE 模板报错。"
      }
    }
  },
  {
    "id": "cpp-16",
    "num": 16,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "`std::variant` és `std::visit`: Típusbiztos uniók",
      "en": "`std::variant` & `std::visit`: Sum Types",
      "zh": "`std::variant` 与 `std::visit`：类型安全联合体"
    },
    "summary": {
      "hu": "Kimerítő (exhaustive) típus-diszpécselés öröklődés és virtuális tábla nélkül.",
      "en": "Exhaustive tagged unions without heap allocation or vtables.",
      "zh": "无需堆分配与虚函数表的穷举式标签联合体。"
    },
    "agenticNote": {
      "hu": "Az ágens-események (`ToolCall | FinalAnswer | BudgetError`) modellezésére a `std::variant` a legtisztább C++ minta.",
      "en": "`std::variant<ToolCall, FinalAnswer, BudgetError>` models agent state machines cleanly on the stack.",
      "zh": "`std::variant` 能在栈上优雅建模智能体状态机事件。"
    },
    "code": "#include <print>\n#include <string>\n#include <variant>\n\nusing Event = std::variant<int, std::string>;\n\nint main() {\n    Event e = std::string{\"mcp_ready\"};\n    std::visit([](const auto& v) { std::println(\"event={}\", v); }, e);\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "Event",
            "v": "variant<int, string>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::variant` csak a felsorolt típusok egyikét tarthatja egy időben.",
          "en": "`std::variant` holds exactly one of its listed alternatives at any time.",
          "zh": "`std::variant` 同一时刻只持有列举类型之一。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "visit",
            "v": "compile-time exhaustive"
          }
        ],
        "out": [
          "event=mcp_ready"
        ],
        "explain": {
          "hu": "Ha a visitor nem kezel minden típust, a kód le sem fordul!",
          "en": "If a visitor misses any alternative, the compiler rejects it immediately!",
          "zh": "若访问者漏掉任意分支，编译器将直接报错！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "heap",
            "v": "no polymorphism overhead"
          }
        ],
        "out": [
          "event=mcp_ready"
        ],
        "explain": {
          "hu": "Gyors, stack-alapú algebrai adattípus C++-ban.",
          "en": "Fast, stack-allocated algebraic data type in C++.",
          "zh": "高性能栈分配代数数据类型。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös a `std::variant` + `std::visit` a klasszikus C `union`-nal szemben?",
        "en": "Why is `std::variant` + `std::visit` superior to a raw C `union`?",
        "zh": "为什么 `std::variant` + `std::visit` 远胜原始 C `union`？"
      },
      "opts": [
        {
          "hu": "Típusbiztos (tudja, melyik tag aktív) és a `std::visit` fordítási időben kényszeríti ki az összes ág kezelését",
          "en": "Type-safe (tracks active tag) and `std::visit` enforces exhaustive handling at compile time",
          "zh": "类型安全（跟踪当前活跃类型），且 `std::visit` 在编译期强制穷举处理"
        },
        {
          "hu": "Kevesebb billentyűleütés",
          "en": "Fewer characters to type",
          "zh": "少敲几个字母"
        },
        {
          "hu": "Automatikusan ment fájlba",
          "en": "Auto-saves to disk",
          "zh": "自动存盘"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A nyers C `union` rossz tagjának olvasása undefined behavior; a `std::variant` ezt kizárja.",
        "en": "Reading the wrong member of a raw C union is UB; `std::variant` makes it type-safe.",
        "zh": "读取裸 C union 错误成员会触发未定义行为，而 `std::variant` 彻底安全。"
      }
    }
  },
  {
    "id": "cpp-17",
    "num": 17,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "Sanitizerek: ASan & UBSan + CTest",
      "en": "Sanitizers: ASan, UBSan & CTest",
      "zh": "内存消毒器：ASan、UBSan 与 CTest"
    },
    "summary": {
      "hu": "Buffer overflow, use-after-free és undefined behavior azonnali leleplezése teszteléskor.",
      "en": "Catch buffer overflows, use-after-free, and UB instantly under CTest.",
      "zh": "在 CTest 运行时实时揪出缓冲区溢出、释放后使用与未定义行为。"
    },
    "agenticNote": {
      "hu": "Minden C++ ágens CI-jében kötelező az `-fsanitize=address,undefined` build — ez a C++ legjobb védőhálója!",
      "en": "Every C++ agent CI pipeline MUST run `-fsanitize=address,undefined` builds under `ctest`!",
      "zh": "每个 C++ 智能体 CI 都必须启用 `-fsanitize=address,undefined` 构建并运行 `ctest`！"
    },
    "code": "#include <cassert>\n#include <optional>\n#include <print>\n\nstd::optional<int> safe_at(const int* p, int n, int idx) {\n    if (idx < 0 || idx >= n) return std::nullopt;\n    return p[idx];\n}\n\nint main() {\n    int arr[2]{-7, 0};\n    assert(safe_at(arr, 2, 1) == 0);\n    assert(!safe_at(arr, 2, 5).has_value());\n    std::println(\"CTest + ASan/UBSan PASS\");\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "bounds",
            "v": "0 <= idx < n"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Határellenőrzés nélkül az `arr[5]` olvasását az AddressSanitizer (ASan) azonnal lekapcsolná!",
          "en": "Without bounds checks, reading `arr[5]` is instantly flagged by AddressSanitizer (ASan)!",
          "zh": "若无边界检查，读取 `arr[5]` 会被 ASan 立即捕获报错！"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "asserts",
            "v": "2 / 2 passed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `0` érték és az érvénytelen index (`nullopt`) is tisztán tesztelt.",
          "en": "Both valid `0` and out-of-bounds `nullopt` pass cleanly.",
          "zh": "有效值 `0` 与越界 `nullopt` 均通过断言。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "gate",
            "v": "cmake --build && ctest"
          }
        ],
        "out": [
          "CTest + ASan/UBSan PASS"
        ],
        "explain": {
          "hu": "Az ASan/UBSan pontos stack trace-t ad az önjavító ágensnek.",
          "en": "ASan/UBSan gives self-healing agents exact stack traces on memory bugs.",
          "zh": "ASan/UBSan 为自愈智能体提供精确到行的内存错误堆栈。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kap el az `-fsanitize=address,undefined` (ASan + UBSan) fordítási kapcsoló?",
        "en": "What bug classes does `-fsanitize=address,undefined` (ASan + UBSan) detect?",
        "zh": "编译选项 `-fsanitize=address,undefined`（ASan + UBSan）能检测哪些缺陷？"
      },
      "opts": [
        {
          "hu": "Heap/stack túlindexelés, use-after-free, memóriaszivárgás és signed integer overflow",
          "en": "Heap/stack out-of-bounds, use-after-free, memory leaks, and signed integer overflow",
          "zh": "堆/栈越界、释放后使用、内存泄漏以及有符号整数溢出等未定义行为"
        },
        {
          "hu": "Elgépelt HTML címkék",
          "en": "Typo in HTML tags",
          "zh": "HTML 标签拼写错误"
        },
        {
          "hu": "Hálózati tűzfal szabályok",
          "en": "Firewall port blocks",
          "zh": "防火墙端口封禁"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A modern C++ fejlesztés elképzelhetetlen ASan/UBSan tesztfuttatás nélkül.",
        "en": "ASan + UBSan are indispensable safety nets in every modern C++ test suite.",
        "zh": "ASan 与 UBSan 是现代 C++ 测试套件不可或缺的安全网。"
      }
    }
  },
  {
    "id": "cpp-18",
    "num": 18,
    "track": "raii",
    "tier": "free",
    "title": {
      "hu": "Modern CMake (`CMakeLists.txt`) & `FetchContent`",
      "en": "Modern Target-Based CMake (`CMakeLists.txt`)",
      "zh": "现代目标导向 CMake (`CMakeLists.txt`)"
    },
    "summary": {
      "hu": "Target-alapú beállítások (`target_compile_features`, `cxx_std_23`) és CTest integráció.",
      "en": "Clean target-scoped C++23 settings, warnings, and `enable_testing()` for CTest.",
      "zh": "基于 Target 的 C++23 编译配置、严格警告与 CTest 集成。"
    },
    "agenticNote": {
      "hu": "Az `AGENTS.md`-ben rögzítsd a pontos `cmake -B build && cmake --build build && ctest --test-dir build` parancsot!",
      "en": "Document `cmake -B build && cmake --build build && ctest --test-dir build` in `AGENTS.md`!",
      "zh": "在 `AGENTS.md` 中明确记录 `cmake -B build && cmake --build build && ctest --test-dir build` 校验命令！"
    },
    "code": "// CMakeLists.txt preview inside C++ lesson:\n#include <print>\n\nint main() {\n    std::println(\"C++ standard macro: {}\", __cplusplus);\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "CMake",
            "v": "target_compile_features(... cxx_std_23)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kerüld a globális `include_directories`-t — mindig `target_*` parancsokat használj!",
          "en": "Prefer modern `target_*` commands over legacy global CMake directives.",
          "zh": "使用现代 `target_*` 指令替代过时的全局 CMake 配置。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "__cplusplus",
            "v": "202302L (C++23)"
          }
        ],
        "out": [
          "C++ standard macro: 202302"
        ],
        "explain": {
          "hu": "A `__cplusplus` makró igazolja, hogy valóban C++23 módban fordult a projekt.",
          "en": "`__cplusplus` verifies that C++23 mode is active in the build.",
          "zh": "`__cplusplus` 宏验证当前构建确实启用了 C++23 标准。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "ctest",
            "v": "integrated"
          }
        ],
        "out": [
          "C++ standard macro: 202302"
        ],
        "explain": {
          "hu": "A `cmake --build build && ctest` egyetlen parancsban fordít és tesztel.",
          "en": "`cmake --build build && ctest` builds and tests in one command.",
          "zh": "`cmake --build build && ctest` 一条命令完成编译与测试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a modern CMake aranyszabálya a fordítási beállítások megadására?",
        "en": "What is modern CMake's golden rule for configuring compiler flags and includes?",
        "zh": "现代 CMake 配置编译选项与头文件路径的黄金法则是什么？"
      },
      "opts": [
        {
          "hu": "Target-szintű parancsok (`target_compile_features`, `target_link_libraries`) használata globális változók helyett",
          "en": "Use target-scoped commands (`target_compile_features`, `target_link_libraries`) instead of global state",
          "zh": "使用目标级命令（`target_*`）替代全局目录与全局标志"
        },
        {
          "hu": "Minden fájlt kézzel fordítani `g++`-szal",
          "en": "Compile every file manually with `g++`",
          "zh": "手敲每条 `g++` 命令"
        },
        {
          "hu": "Csak C++98 szabványt használni",
          "en": "Stick to C++98 only",
          "zh": "只用 C++98"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A target-alapú CMake tisztán kezeli a tranzitív függőségeket és a CTest célokat.",
        "en": "Target-based CMake propagates dependencies cleanly across libraries and tests.",
        "zh": "目标导向 CMake 清晰管理传递依赖与测试目标。"
      }
    }
  },
  {
    "id": "cpp-19",
    "num": 19,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "C++20 `std::jthread` és kooperatív `std::stop_token`",
      "en": "C++20 `std::jthread` & `std::stop_token`",
      "zh": "C++20 `std::jthread` 与协作式 `std::stop_token`"
    },
    "summary": {
      "hu": "RAII-szál, amely destruáláskor automatikusan megállítja és `join()`-olja magát!",
      "en": "RAII thread that automatically requests stop and joins on destruction—no `std::terminate`!",
      "zh": "析构时自动请求停止并 `join()` 的 RAII 线程，彻底告别遗漏 join 崩溃！"
    },
    "agenticNote": {
      "hu": "Soha ne használj régi `std::thread`-et `std::jthread` helyett: egy kivétel miatti elfelejtett `join()` azonnal `std::terminate()`-tel öli meg a programot!",
      "en": "Prefer `std::jthread` over raw `std::thread`: forgetting `join()` on an exception crashes via `std::terminate()`!",
      "zh": "优先选用 `std::jthread`：旧版 `std::thread` 若在异常路径漏掉 `join()` 会直接 `std::terminate()` 崩溃！"
    },
    "code": "#include <print>\n#include <stop_token>\n#include <thread>\n\nint main() {\n    std::jthread worker([](std::stop_token st) {\n        if (!st.stop_requested()) std::println(\"jthread running cleanly\");\n    });\n    // auto-requests stop and joins on scope exit!\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "jthread",
            "v": "RAII + built-in stop_source"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::jthread` automatikusan átad egy `std::stop_token`-t a szálfüggvénynek.",
          "en": "`std::jthread` automatically passes a cooperative `std::stop_token` into the worker.",
          "zh": "`std::jthread` 自动向线程函数注入协作取消令牌 `std::stop_token`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "running",
            "v": "worker active"
          }
        ],
        "out": [
          "jthread running cleanly"
        ],
        "explain": {
          "hu": "A szál biztonságosan ellenőrzi, kértek-e leállítást.",
          "en": "The worker polls `stop_requested()` cleanly.",
          "zh": "工作线程安全轮询 `stop_requested()`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "dtor",
            "v": "request_stop() + join()"
          }
        ],
        "out": [
          "jthread running cleanly"
        ],
        "explain": {
          "hu": "Kilépéskor a destruktor automatikusan leállítja és megvárja a szálat.",
          "en": "On scope exit, the destructor automatically requests stop and joins.",
          "zh": "离开作用域时析构函数自动请求停机并汇合线程。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye a `std::jthread`-nek a régi `std::thread`-del szemben?",
        "en": "What is the key advantage of `std::jthread` over `std::thread`?",
        "zh": "`std::jthread` 相比 `std::thread` 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "RAII destruktora automatikusan meghívja a `request_stop()` + `join()`-t, és beépített `stop_token`-t ad",
          "en": "RAII destructor auto-joins and requests cooperative cancellation via built-in `stop_token`",
          "zh": "RAII 析构自动请求协作取消并 `join()`，内置 `stop_token`"
        },
        {
          "hu": "GPU-n fut automatikusan",
          "en": "Automatically runs on GPU",
          "zh": "自动在 GPU 上运行"
        },
        {
          "hu": "Nem igényel szinkronizációt megosztott adaton",
          "en": "Needs no synchronization on shared data",
          "zh": "共享数据无需同步"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std::jthread` megszünteti a C++11 szálak leggyakoribb élettartam-hibáját.",
        "en": "`std::jthread` eliminates the #1 lifetime footgun of C++11 threads.",
        "zh": "`std::jthread` 消除了 C++11 线程最常见的生命周期陷阱。"
      }
    }
  },
  {
    "id": "cpp-20",
    "num": 20,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "`std::scoped_lock` és `std::atomic`",
      "en": "`std::scoped_lock` & `std::atomic`",
      "zh": "`std::scoped_lock` 死锁防护与 `std::atomic`"
    },
    "summary": {
      "hu": "Holtpontmentes többszörös lockolás és lock-free atomi számlálók.",
      "en": "Deadlock-free multi-mutex locking and lock-free `std::atomic` counters.",
      "zh": "免死锁多互斥锁管理与无锁 `std::atomic` 原子计数。"
    },
    "agenticNote": {
      "hu": "Soha ne hívj nyers `mtx.lock()`/`mtx.unlock()`-ot — mindig RAII `std::scoped_lock` vagy `std::atomic`!",
      "en": "Never call manual `mtx.lock()`/`mtx.unlock()`—always use RAII `std::scoped_lock` or `std::atomic`!",
      "zh": "切勿手动调用 `mtx.lock()`/`unlock()`，一律使用 RAII `std::scoped_lock` 或 `std::atomic`！"
    },
    "code": "#include <atomic>\n#include <mutex>\n#include <print>\n\nint main() {\n    std::mutex m1, m2;\n    std::atomic<int> tokens{0};\n    {\n        std::scoped_lock lock(m1, m2); // deadlock-free!\n        tokens.fetch_add(250, std::memory_order_relaxed);\n    }\n    std::println(\"tokens={}\", tokens.load());\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "scoped_lock",
            "v": "locks m1 & m2 deadlock-free"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::scoped_lock` holtpont-elkerülő algoritmussal zárja mindkét mutexet és automatikusan feloldja kilépéskor.",
          "en": "`std::scoped_lock` acquires multiple mutexes deadlock-free and unlocks via RAII.",
          "zh": "`std::scoped_lock` 以无死锁算法同时锁定多个互斥锁并在离开作用域时自动解锁。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "tokens",
            "v": "250 (atomic)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `fetch_add` hardveres atomi utasítással növeli a token-számlálót.",
          "en": "`fetch_add` updates the counter with a single lock-free CPU atomic instruction.",
          "zh": "`fetch_add` 使用单条硬件原子指令完成计数累加。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "unlocked",
            "v": "both mutexes released"
          }
        ],
        "out": [
          "tokens=250"
        ],
        "explain": {
          "hu": "Kivételbiztos és holtpontmentes szinkronizáció.",
          "en": "Exception-safe, deadlock-free concurrency.",
          "zh": "异常安全且杜绝死锁的并发同步。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös a `std::scoped_lock lock(m1, m2);` két külön `lock_guard` helyett?",
        "en": "Why is `std::scoped_lock lock(m1, m2);` better than two separate `lock_guard` objects?",
        "zh": "为什么 `std::scoped_lock lock(m1, m2);` 优于两个独立的 `lock_guard`？"
      },
      "opts": [
        {
          "hu": "Beépített holtpont-elkerülő algoritmussal szerzi meg mindkét lockot, sorrendtől függetlenül",
          "en": "Uses a built-in deadlock-avoidance algorithm regardless of lock ordering across threads",
          "zh": "内置死锁避免算法，无需担心多线程加锁顺序不一致导致死锁"
        },
        {
          "hu": "Nem zárja le a mutexeket",
          "en": "Does not actually lock mutexes",
          "zh": "实际不加锁"
        },
        {
          "hu": "Csak egy szálon működik",
          "en": "Single-threaded only",
          "zh": "仅限单线程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Két szál eltérő sorrendű `lock_guard`-ja klasszikus deadlockot okoz; a `scoped_lock` ezt megelőzi.",
        "en": "Locking `m1` then `m2` on one thread and `m2` then `m1` on another deadlocks; `scoped_lock` prevents it.",
        "zh": "不同线程相反顺序加锁会引发经典死锁，`scoped_lock` 彻底消除该隐患。"
      }
    }
  },
  {
    "id": "cpp-21",
    "num": 21,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Termelő-fogyasztó sor (`condition_variable_any`)",
      "en": "Producer-Consumer Queues & `stop_token`",
      "zh": "生产者-消费者队列与 `condition_variable_any`"
    },
    "summary": {
      "hu": "Ébreszthető várakozás spurious wakeup ellen predikátummal.",
      "en": "Condition variables with predicates guarding against spurious wakeups.",
      "zh": "使用带谓词的条件变量防御虚假唤醒并支持优雅停止。"
    },
    "agenticNote": {
      "hu": "A `condition_variable_any::wait(lock, st, pred)` automatikusan felébred, ha a `stop_token` leállítást jelez!",
      "en": "`condition_variable_any::wait(lock, st, pred)` wakes immediately on `stop_token` cancellation!",
      "zh": "`condition_variable_any::wait(lock, st, pred)` 会在收到 `stop_token` 取消信号时立即唤醒！"
    },
    "code": "#include <print>\n#include <queue>\n\nint main() {\n    std::queue<int> q;\n    q.push(101); q.push(102);\n    while (!q.empty()) {\n        std::println(\"processed job {}\", q.front());\n        q.pop();\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "queue",
            "v": "[101, 102]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "FIFO sorban gyűjtjük a beérkező ágens-feladatokat.",
          "en": "FIFO queue buffers incoming agent jobs cleanly.",
          "zh": "FIFO 队列有序缓冲待执行的智能体任务。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "front",
            "v": "101"
          }
        ],
        "out": [
          "processed job 101"
        ],
        "explain": {
          "hu": "Több szál esetén mutex + `cv.wait(lock, st, [&]{ return !q.empty(); })` védi a sort.",
          "en": "Across threads, pair with a mutex and predicate `cv.wait(lock, st, [&]{ return !q.empty(); })`.",
          "zh": "多线程下搭配互斥锁与谓词 `cv.wait` 保护队列。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "queue",
            "v": "empty"
          }
        ],
        "out": [
          "processed job 101",
          "processed job 102"
        ],
        "explain": {
          "hu": "Tiszta, elakadásmentes feladat-feldolgozás.",
          "en": "Clean, starvation-free job draining.",
          "zh": "简洁且无饥饿的任务消费。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező mindig predikátumot adni `cv.wait(lock, predicate)` híváshoz?",
        "en": "Why must you always pass a predicate to `cv.wait(lock, predicate)`?",
        "zh": "为什么调用 `cv.wait(lock, predicate)` 时必须传入谓词？"
      },
      "opts": [
        {
          "hu": "Véd a hamis ébredések (spurious wakeups) és az elveszett értesítések ellen",
          "en": "Guards against OS spurious wakeups and lost wake-up notifications",
          "zh": "防范操作系统虚假唤醒与通知丢失"
        },
        {
          "hu": "Csak így fordul le C++23-ban",
          "en": "Only syntax allowed in C++23",
          "zh": "C++23 仅允许该语法"
        },
        {
          "hu": "Kikapcsolja a mutexet",
          "en": "Disables the mutex",
          "zh": "关闭互斥锁"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A predikátum ciklusban ellenőrzi, hogy valóban teljesült-e a feltétel ébredés után.",
        "en": "The predicate re-checks the condition in a loop upon every wakeup.",
        "zh": "谓词在每次唤醒后都会重新验证条件是否真实成立。"
      }
    }
  },
  {
    "id": "cpp-22",
    "num": 22,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Adatorientált elrendezés (SoA vs AoS) & Cache-lokalitás",
      "en": "Data-Oriented Design & L1 Cache Locality",
      "zh": "面向数据设计（SoA vs AoS）与 L1 缓存局部性"
    },
    "summary": {
      "hu": "Miért 10x gyorsabb a folytonos `std::vector` a láncolt listánál (`std::list`).",
      "en": "Why contiguous `std::vector` beats pointer-chasing `std::list` by an order of magnitude.",
      "zh": "为何连续内存 `std::vector` 的遍历速度比指针跳转的 `std::list` 快一个数量级。"
    },
    "agenticNote": {
      "hu": "AI embedding és mátrixszorzás során a folytonos memória (SoA) teszi lehetővé a CPU automatikus SIMD vektorizálását!",
      "en": "Contiguous arrays unlock CPU auto-vectorization (AVX2/NEON) for embeddings and inference!",
      "zh": "连续内存布局是解锁 CPU 自动 SIMD 向量化（AVX2/NEON）加速推理的前提！"
    },
    "code": "#include <print>\n#include <vector>\n\nstruct StationSoA {\n    std::vector<int> temps;\n    std::vector<bool> online;\n};\n\nint main() {\n    StationSoA s{{-7, -2, 0}, {true, true, false}};\n    int sum = 0;\n    for (std::size_t i = 0; i < s.temps.size(); ++i)\n        if (s.online[i]) sum += s.temps[i];\n    std::println(\"active sum={}\", sum);\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "layout",
            "v": "Structure of Arrays (SoA)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az SoA külön folytonos tömbökben tárolja a gyakran bejárt mezőket.",
          "en": "SoA packs hot fields contiguously in L1 cache lines.",
          "zh": "SoA 将高频访问字段紧密排布在连续 L1 缓存行内。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "prefetch",
            "v": "linear hardware prefetch"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A CPU prefetcher előre betölti a következő cache-sorokat nulla cache-miss-szel.",
          "en": "The hardware prefetcher streams sequential cache lines effortlessly.",
          "zh": "硬件预取器顺滑预加载连续缓存行，大幅降低缓存未命中。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "sum",
            "v": "-9 (index 2 offline)"
          }
        ],
        "out": [
          "active sum=-9"
        ],
        "explain": {
          "hu": "Alapvető technika játék- és AI-inference motorokban.",
          "en": "Core technique behind game engines and C++ LLM runtimes.",
          "zh": "游戏引擎与 C++ 大模型推理内核的核心优化手法。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veri meg szinte mindig a `std::vector` a `std::list`-et teljesítményben?",
        "en": "Why does `std::vector` almost always outperform `std::list` on modern CPUs?",
        "zh": "在现代 CPU 上，为什么 `std::vector` 几乎总是完胜 `std::list`？"
      },
      "opts": [
        {
          "hu": "Folytonos memóriája maximálisan kihasználja az L1/L2 cache sorokat és a hardveres prefetchert",
          "en": "Contiguous memory maximizes L1/L2 cache-line utilization and hardware prefetching",
          "zh": "连续内存布局极大提升 L1/L2 缓存命中率与硬件预取效率"
        },
        {
          "hu": "A `std::list` nem tárolhat `int`-et",
          "en": "`std::list` cannot hold `int`",
          "zh": "`std::list` 不能存 `int`"
        },
        {
          "hu": "A `std::vector` O(1)-ben szúr be középre",
          "en": "`std::vector` inserts in the middle in O(1)",
          "zh": "`std::vector` 中间插入是 O(1)"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A pointer-chasing cache-miss 100x lassabb az L1 cache elérésénél.",
        "en": "RAM pointer-chasing stalls are ~100x slower than L1 cache hits.",
        "zh": "随机指针跳转引发的主存访问延迟比 L1 缓存慢约百倍。"
      }
    }
  },
  {
    "id": "cpp-23",
    "num": 23,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "SIMD & Auto-vektorizáció (`-O3`)",
      "en": "SIMD & Compiler Auto-Vectorization",
      "zh": "SIMD 与编译器自动向量化"
    },
    "summary": {
      "hu": "Egyetlen CPU utasítással 4–8 lebegőpontos szorzás-összeadás (FMA) AI skalárszorzatokhoz.",
      "en": "Process 4–8 floats per CPU cycle with auto-vectorized dot products for AI inference.",
      "zh": "每周期并行计算 4–8 个浮点乘加，加速 AI 向量点积与推理。"
    },
    "agenticNote": {
      "hu": "A szoros, elágazásmentes folytonos `float` ciklusokat a Clang/GCC `-O3` automatikusan NEON/AVX2 SIMD utasításokra fordítja!",
      "en": "Tight, branchless loops over contiguous `float` spans auto-vectorize to AVX2/NEON under `-O3`!",
      "zh": "针对连续 `float` 数组的紧凑无分支循环在 `-O3` 下会被自动向量化为 AVX2/NEON 指令！"
    },
    "code": "#include <print>\n#include <span>\n\nfloat dot(std::span<const float> a, std::span<const float> b) {\n    float acc = 0.0f;\n    for (std::size_t i = 0; i < a.size(); ++i) acc += a[i] * b[i];\n    return acc;\n}\n\nint main() {\n    float x[4]{1.0f, 2.0f, 3.0f, 4.0f};\n    float y[4]{0.5f, 0.5f, 0.5f, 0.5f};\n    std::println(\"dot={:.1f}\", dot(x, y));\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "SIMD",
            "v": "4x float32 per NEON/SSE reg"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 4 db `float` pontosan kitölt egy 128 bites SIMD regisztert (AVX2-n 8 db).",
          "en": "4 floats fill a 128-bit NEON/SSE register (8 floats in 256-bit AVX2).",
          "zh": "4 个 float 正好填满一个 128 位 NEON/SSE 向量寄存器。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "FMA",
            "v": "fused multiply-add"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Elágazásmentes ciklus = nulla branch misprediction.",
          "en": "Branchless inner loop eliminates branch mispredictions.",
          "zh": "无分支内层循环彻底消除分支预测失败。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "dot",
            "v": "5.0"
          }
        ],
        "out": [
          "dot=5.0"
        ],
        "explain": {
          "hu": "Ugyanez a mag hajtja a lokális `llama.cpp` és vektor-kereső motorokat.",
          "en": "This exact kernel pattern powers local `llama.cpp` and vector search engines.",
          "zh": "本地 `llama.cpp` 与向量搜索引擎的核心算子正是基于此模式。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi segíti legjobban a C++ fordítót abban, hogy egy ciklust automatikusan SIMD utasításokra vektorizáljon?",
        "en": "What best helps a C++ compiler auto-vectorize a numeric loop into SIMD instructions?",
        "zh": "以下哪项最有助于 C++ 编译器将数值循环自动向量化为 SIMD 指令？"
      },
      "opts": [
        {
          "hu": "Folytonos memória (`span`/`vector`), egyszerű számolt ciklus és belső elágazások elkerülése",
          "en": "Contiguous memory (`span`/`vector`), simple counted loops, and branchless inner bodies",
          "zh": "连续内存布局、规整计数循环以及无分支的内层循环体"
        },
        {
          "hu": "Virtuális függvényhívás minden elemnél",
          "en": "Virtual method calls per element",
          "zh": "每个元素调用虚函数"
        },
        {
          "hu": "`std::list` használata",
          "en": "Using `std::list`",
          "zh": "使用 `std::list`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Folytonos tömbök és elágazásmentes aritmetika = maximális SIMD kihasználtság.",
        "en": "Contiguous arrays plus branchless math unlock peak SIMD throughput.",
        "zh": "连续数组叠加无分支算术可榨干现代 CPU 的 SIMD 算力。"
      }
    }
  },
  {
    "id": "cpp-24",
    "num": 24,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Időmérés: `std::chrono::steady_clock`",
      "en": "Timing with `std::chrono::steady_clock`",
      "zh": "高精度单调计时：`std::chrono::steady_clock`"
    },
    "summary": {
      "hu": "Típusos időegységek és monoton óra inference-késleltetés méréséhez.",
      "en": "Strongly typed durations and monotonic clocks for inference benchmarking.",
      "zh": "强类型时间单位与单调时钟，精准测量推理延迟。"
    },
    "agenticNote": {
      "hu": "Soha ne `system_clock`-kal mérj időtartamot — mindig `steady_clock`-ot használj, hogy NTP ugrás ne rontsa el a mérést!",
      "en": "Always measure latency with `steady_clock`, never `system_clock`, to stay immune to NTP adjustments!",
      "zh": "耗时统计务必采用 `steady_clock` 而非 `system_clock`，防止 NTP 校时干扰！"
    },
    "code": "#include <chrono>\n#include <print>\n\nint main() {\n    using namespace std::chrono;\n    auto t0 = steady_clock::now();\n    volatile int work = 42 * 42;\n    auto us = duration_cast<microseconds>(steady_clock::now() - t0);\n    std::println(\"work={} elapsed={}us\", work, us.count());\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "clock",
            "v": "steady_clock (monotonic)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `steady_clock` garantáltan csak előre halad, sose ugrik vissza.",
          "en": "`steady_clock` is strictly monotonic and never jumps backward.",
          "zh": "`steady_clock` 严格单调递增，永不回拨。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "unit",
            "v": "microseconds (type-safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std::chrono` fordítási időben megakadályozza a ms/us/s keverést.",
          "en": "`std::chrono` prevents unit mixups at compile time.",
          "zh": "`std::chrono` 在编译期消除秒、毫秒、微秒混用 bug。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "out",
            "v": "work=1764 elapsed=0us"
          }
        ],
        "out": [
          "work=1764 elapsed=0us"
        ],
        "explain": {
          "hu": "Precíz mikrobenchmark alapmodul.",
          "en": "Accurate microsecond instrumentation ready for production.",
          "zh": "可直接用于生产环境的高精度微秒级埋点。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik `std::chrono` órával szabad időtartamot (latency) mérni C++-ban?",
        "en": "Which `std::chrono` clock should be used to measure elapsed latency in C++?",
        "zh": "C++ 中测量耗时延迟应使用哪个 `std::chrono` 时钟？"
      },
      "opts": [
        {
          "hu": "`std::chrono::steady_clock`",
          "en": "`std::chrono::steady_clock`",
          "zh": "`std::chrono::steady_clock`"
        },
        {
          "hu": "`std::chrono::system_clock`",
          "en": "`std::chrono::system_clock`",
          "zh": "`std::chrono::system_clock`"
        },
        {
          "hu": "`std::time(nullptr)`",
          "en": "`std::time(nullptr)`",
          "zh": "`std::time(nullptr)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `system_clock` naptári időpontokra való; időtartam mérésére kizárólag a monoton `steady_clock` biztonságos.",
        "en": "`system_clock` is for calendar timestamps; elapsed measurements belong on monotonic `steady_clock`.",
        "zh": "`system_clock` 用于日历时间戳，耗时测量必须用单调 `steady_clock`。"
      }
    }
  },
  {
    "id": "cpp-25",
    "num": 25,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Strukturált naplózás `stderr`-re (`std::println(stderr, ...)`)",
      "en": "Structured Logging to `stderr` in C++23",
      "zh": "C++23 向 `stderr` 输出结构化日志"
    },
    "summary": {
      "hu": "Tiszta JSON naplósorok `stderr`-re, hogy a `stdout` MCP JSON-RPC csatorna tiszta maradjon.",
      "en": "Emit clean JSON log lines to `stderr` so `stdout` stays pure for MCP JSON-RPC.",
      "zh": "将 JSON 日志写往 `stderr`，确保 `stdout` MCP 协议帧纯净无污染。"
    },
    "agenticNote": {
      "hu": "C++23-ban a `std::println(stderr, ...)` 1 sorban ír biztonságosan a hibakimenetre `iostream` globális állapot nélkül!",
      "en": "C++23 `std::println(stderr, ...)` writes cleanly to `stderr` without mutable `iostream` flags!",
      "zh": "C++23 的 `std::println(stderr, ...)` 一行安全写往 `stderr`，无 `iostream` 全局格式状态污染！"
    },
    "code": "#include <cstdio>\n#include <print>\n#include <string_view>\n\nvoid log_json(std::string_view event, int ms) {\n    std::println(stderr, \"{{\\\"event\\\":\\\"{}\\\",\\\"ms\\\":{}}}\", event, ms);\n}\n\nint main() {\n    log_json(\"mcp_call\", 4);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "stream",
            "v": "stderr (MCP safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `{{` és `}}` escape-elt kapcsos zárójelek `std::format`-ban.",
          "en": "`{{` and `}}` escape literal braces in `std::format` strings.",
          "zh": "`std::format` 中用 `{{` 和 `}}` 转义字面量花括号。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "stdout",
            "v": "untouched"
          }
        ],
        "out": [
          "{\"event\":\"mcp_call\",\"ms\":4}"
        ],
        "explain": {
          "hu": "A `stdout` szabad marad a JSON-RPC válaszoknak.",
          "en": "`stdout` remains completely clean for JSON-RPC frames.",
          "zh": "`stdout` 保持纯净专供 JSON-RPC 帧使用。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "speed",
            "v": "native fprintf speed"
          }
        ],
        "out": [
          "{\"event\":\"mcp_call\",\"ms\":4}"
        ],
        "explain": {
          "hu": "Gyorsabb és szálbiztosabb, mint a régi `std::cerr << ...`.",
          "en": "Faster and cleaner than fragmented `std::cerr <<` chains.",
          "zh": "比碎片化的 `std::cerr <<` 更快更整洁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan írsz ki egy szó szerinti `{` karaktert C++23 `std::println` formátumsztringben?",
        "en": "How do you emit a literal `{` character in a C++23 `std::println` format string?",
        "zh": "在 C++23 `std::println` 格式字符串中如何输出字面量 `{`？"
      },
      "opts": [
        {
          "hu": "Duplázással: `{{`",
          "en": "By doubling it: `{{`",
          "zh": "双写转义：`{{`"
        },
        {
          "hu": "`\\{`",
          "en": "`\\{`",
          "zh": "`\\{`"
        },
        {
          "hu": "`%{`",
          "en": "`%{`",
          "zh": "`%{`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Hasonlóan a Python és Rust `format` szintaxishoz, C++23-ban is `{{` és `}}` a szó szerinti zárójel.",
        "en": "Just like Python and Rust formatting, C++23 escapes braces as `{{` and `}}`.",
        "zh": "与 Python、Rust 格式化一致，C++23 使用 `{{` 和 `}}` 转义花括号。"
      }
    }
  },
  {
    "id": "cpp-26",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Parancssori argumentumok (`std::span<char*>`) & CLI",
      "en": "Safe CLI Parsing with `std::span`",
      "zh": "用 `std::span` 安全解析命令行参数"
    },
    "summary": {
      "hu": "Modern C++ `argc`/`argv` csomagolás határbiztos `std::string_view` vektorba.",
      "en": "Wrap legacy `argc`/`argv` into bounds-safe `std::string_view` spans immediately.",
      "zh": "入口第一时间将传统 `argc`/`argv` 封装为安全的 `std::string_view` 集合。"
    },
    "agenticNote": {
      "hu": "Soha ne indexelj nyersen `argv[2]`-t `argc` ellenőrzés nélkül — csomagold `std::span` alá az első sorban!",
      "en": "Never index raw `argv[2]` unchecked—wrap `argv` in a `std::span` on line 1 of `main`!",
      "zh": "切勿未经检查直接索引 `argv[2]`，在 `main` 第一行就转为安全视图！"
    },
    "code": "#include <print>\n#include <span>\n#include <string_view>\n\nint main(int argc, char* argv[]) {\n    std::span<char*> args(argv, static_cast<std::size_t>(argc));\n    std::string_view city = args.size() > 1 ? args[1] : \"Budapest\";\n    std::println(\"CLI city={}\", city);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "args",
            "v": "std::span<char*>(argc)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `args` span együtt hordozza a hosszt és a pointert.",
          "en": "`args` bundles `argv` and `argc` into a safe span.",
          "zh": "`args` 将 `argv` 与 `argc` 封装为带边界检查的 span。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "city",
            "v": "\"Budapest\" (safe fallback)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha nincs megadva 1. argumentum, biztonságosan alapértéket vesz fel.",
          "en": "Safely falls back to `\"Budapest\"` when no argument is provided.",
          "zh": "未传参时安全回退到默认值 `\"Budapest\"`。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "CLI city=Budapest"
          }
        ],
        "out": [
          "CLI city=Budapest"
        ],
        "explain": {
          "hu": "Nulla nyers pointer-aritmetika, 0 memóriahiba.",
          "en": "Zero raw pointer arithmetic, zero out-of-bounds risk.",
          "zh": "零裸指针算术，零越界风险。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `std::span<char*>(argv, argc)`-be csomagolni a parancssori argumentumokat `main()` elején?",
        "en": "Why wrap `argv`/`argc` into `std::span<char*>` at the top of `main()`?",
        "zh": "为什么建议在 `main()` 开头将 `argv`/`argc` 包装为 `std::span<char*>`？"
      },
      "opts": [
        {
          "hu": "Biztonságos `.size()` és range-based `for` bejárást ad nyers pointer-aritmetika helyett",
          "en": "Enables safe `.size()` checks and range-based `for` loops without raw pointer math",
          "zh": "支持安全的 `.size()` 检查与范围 `for` 循环，告别裸指针运算"
        },
        {
          "hu": "Átírja a parancssort JSON-ba",
          "en": "Converts CLI flags to JSON",
          "zh": "自动转成 JSON"
        },
        {
          "hu": "Kötelező CMake szabály",
          "en": "Required by CMake",
          "zh": "CMake 强制要求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A C++ Core Guidelines hivatalosan is ezt ajánlja nyers `(ptr, len)` párok kiváltására.",
        "en": "This follows the C++ Core Guidelines to eliminate raw `(ptr, count)` interfaces.",
        "zh": "这完全符合 C++ Core Guidelines 消除裸指针加长度接口的建议。"
      }
    }
  },
  {
    "id": "cpp-27",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Fájlkezelés RAII-val (`std::ifstream` / `std::ofstream`)",
      "en": "RAII File I/O & `std::expected`",
      "zh": "RAII 文件读写与 `std::expected` 错误传播"
    },
    "summary": {
      "hu": "Fájlok automatikus lezárása és explicit hiba-visszaadás `std::expected`-del.",
      "en": "Automatic file closure on scope exit paired with explicit `std::expected` errors.",
      "zh": "作用域退出自动关闭文件句柄，并搭配 `std::expected` 清晰报告错误。"
    },
    "agenticNote": {
      "hu": "A C++ `ifstream` destruktora automatikusan lezárja a fájlleírót — még akkor is, ha a sorfeldolgozás hibával kilép!",
      "en": "`std::ifstream`'s destructor closes the file descriptor automatically even on early error returns!",
      "zh": "`std::ifstream` 析构时自动关闭文件描述符，即使提前返回也绝不泄漏句柄！"
    },
    "code": "#include <expected>\n#include <print>\n#include <sstream>\n#include <string>\n\nstd::expected<std::string, std::string> read_first_line(std::istringstream& in) {\n    std::string line;\n    if (!std::getline(in, line)) return std::unexpected(\"empty stream\");\n    return line;\n}\n\nint main() {\n    std::istringstream src{\"Hill,-7\\nPark,-2\\n\"};\n    if (auto line = read_first_line(src)) std::println(\"line={}\", *line);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "param",
            "v": "std::istringstream& (testable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Absztrakt `std::istream&` fogadása lehetővé teszi fájl és memória-stream tesztelését is.",
          "en": "Accepting `std::istream&` lets unit tests pass `std::istringstream` with no disk I/O.",
          "zh": "接收抽象输入流使单元测试可用 `std::istringstream` 零磁盘测试。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "eof guard",
            "v": "returns unexpected"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Üres fájl esetén nem üres stringgel tévesztjük meg a hívót, hanem `std::unexpected`-del.",
          "en": "Empty input returns an explicit `std::unexpected` instead of a silent empty string.",
          "zh": "空输入返回明确错误，绝不静默返回空串误导调用方。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "line",
            "v": "\"Hill,-7\""
          }
        ],
        "out": [
          "line=Hill,-7"
        ],
        "explain": {
          "hu": "Tiszta, tesztelhető és szivárgásmentes I/O.",
          "en": "Clean, leak-free, unit-testable I/O.",
          "zh": "简洁、无泄漏、易单测的流式读写。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Szükséges-e kézzel meghívni a `file.close()`-t egy lokális `std::ifstream` végén?",
        "en": "Do you have to manually call `file.close()` at the end of a local `std::ifstream` scope?",
        "zh": "局部 `std::ifstream` 离开作用域前必须手动调用 `file.close()` 吗？"
      },
      "opts": [
        {
          "hu": "Nem, a RAII destruktor automatikusan lezárja kilépéskor (bár írásnál `flush` hibát érdemes ellenőrizni)",
          "en": "No, the RAII destructor closes it automatically (though checking write errors on `ofstream` is good practice)",
          "zh": "不需要，RAII 析构会自动关闭（写入 `ofstream` 时检查状态位更佳）"
        },
        {
          "hu": "Igen, különben nem fordul le",
          "en": "Yes, otherwise compilation fails",
          "zh": "必须，否则无法编译"
        },
        {
          "hu": "Igen, mert C++-ban nincs destruktor",
          "en": "Yes, C++ has no destructors",
          "zh": "必须，C++ 没有析构函数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a RAII egyik legkényelmesebb mindennapi haszna C++-ban.",
        "en": "Automatic handle closure via RAII prevents descriptor leaks across all return paths.",
        "zh": "RAII 自动关闭句柄，确保所有分支路径零描述符泄漏。"
      }
    }
  }
];
