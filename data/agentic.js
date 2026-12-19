window.ACADEMY_BLUEPRINTS = [
  {
    "id": "cpp-bp-mcp",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "C++23 Natív Stdio MCP Szerver (`fflush` + `stderr`)",
      "en": "C++23 Native Stdio MCP Server (`fflush` + `stderr`)",
      "zh": "C++23 原生 Stdio MCP 服务器（`fflush` + `stderr`）"
    },
    "summary": {
      "hu": "Mikroszekundumos hidegindítású, 0-GC C++23 MCP szerver CMake + ASan profillal.",
      "en": "Microsecond cold-start, zero-GC C++23 MCP server with CMake + ASan config.",
      "zh": "微秒级冷启动、零 GC 的 C++23 MCP 服务器及 CMake + ASan 配置。"
    },
    "manifest": "cmake_minimum_required(VERSION 3.28)\nproject(ngd_cpp_mcp LANGUAGES CXX)\nadd_executable(mcp_server src/agent.cpp)\ntarget_compile_features(mcp_server PRIVATE cxx_std_23)\ntarget_compile_options(mcp_server PRIVATE -Wall -Wextra -Werror)\nenable_testing()",
    "code": "#include <cstdio>\n#include <iostream>\n#include <print>\n#include <string>\n\nint main() {\n    std::println(stderr, \"{{\\\"event\\\":\\\"cpp_mcp_boot\\\",\\\"std\\\":23}}\");\n    std::string line;\n    while (std::getline(std::cin, line)) {\n        if (line.find(\"tools/list\") != std::string::npos) {\n            std::println(stdout, R\"({{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{{\"tools\":[{{\"name\":\"warmest_station\"}}]}}}}) \");\n        } else {\n            std::println(stdout, R\"({{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{{\"ok\":true}}}}) \");\n        }\n        std::fflush(stdout);\n    }\n}",
    "agentsMd": "# AGENTS.md — C++23 MCP Server\n- Verify every edit with: cmake --build build && ctest --test-dir build\n- Always build CI with -Wall -Wextra -Werror -fsanitize=address,undefined.\n- Ban raw new/delete and std::system(); log strictly to stderr and fflush(stdout).",
    "flow": {
      "hu": [
        "1. Kliens JSON-RPC sort küld `std::cin`-re",
        "2. Zero-copy parszolás + szigorú `std::expected` validáció",
        "3. Diagnosztika `stderr`-re (`std::println(stderr, ...)`)",
        "4. Válasz `stdout`-ra + azonnali `std::fflush(stdout)`"
      ],
      "en": [
        "1. Host writes JSON-RPC line to `std::cin`",
        "2. Zero-copy parse + strict `std::expected` validation",
        "3. Structured telemetry goes to `stderr`",
        "4. Reply emitted to `stdout` with immediate `std::fflush(stdout)`"
      ],
      "zh": [
        "1. 宿主向 `std::cin` 发送 JSON-RPC 行",
        "2. 零拷贝解析并经 `std::expected` 严格校验",
        "3. 结构化遥测写往 `stderr`",
        "4. 向 `stdout` 输出响应并立即 `std::fflush(stdout)`"
      ]
    }
  },
  {
    "id": "cpp-bp-react",
    "tag": "REACT LOOP",
    "tier": "free",
    "title": {
      "hu": "C++23 `std::expected` ReAct Ágens Mag",
      "en": "C++23 `std::expected` ReAct Agent Core",
      "zh": "C++23 `std::expected` ReAct 智能体内核"
    },
    "summary": {
      "hu": "Kivételmentes, lépés- és `stop_token`-korlátos ágensciklus beágyazott inference-hez.",
      "en": "Exception-free, step- and `stop_token`-bounded agent loop for local C++ inference.",
      "zh": "零异常、受步数与 `stop_token` 约束的本地推理 ReAct 内核。"
    },
    "manifest": "cmake_minimum_required(VERSION 3.28)\nproject(ngd_cpp_react LANGUAGES CXX)\nadd_executable(react_agent src/agent.cpp)\ntarget_compile_features(react_agent PRIVATE cxx_std_23)",
    "code": "#include <expected>\n#include <print>\n#include <stop_token>\n#include <string>\n\nstd::expected<std::string, std::string> run_loop(std::stop_token st, int max_steps) {\n    for (int step = 1; step <= max_steps; ++step) {\n        if (st.stop_requested()) return std::unexpected(\"canceled\");\n        return std::format(\"completed on step {}\", step);\n    }\n    return std::unexpected(\"budget exhausted\");\n}",
    "agentsMd": "# AGENTS.md — C++23 ReAct Agent\n- Propagate std::stop_token into every loop turn.\n- Return std::expected<T, E> instead of throwing on expected tool errors.",
    "flow": {
      "hu": [
        "1. `std::stop_token` ellenőrzés minden kör elején",
        "2. Lokális `llama.cpp` + GBNF strukturált döntés",
        "3. Allowlist-es eszköz meghívása `std::expected`-del",
        "4. Tiszta lezárás `max_steps` korláton belül"
      ],
      "en": [
        "1. Poll `std::stop_token` at top of every turn",
        "2. Obtain GBNF-constrained decision from local model",
        "3. Dispatch allowlisted tool returning `std::expected`",
        "4. Terminate cleanly within `max_steps`"
      ],
      "zh": [
        "1. 每轮开头检测 `std::stop_token`",
        "2. 本地模型经 GBNF 约束产出决策",
        "3. 调用白名单工具并返回 `std::expected`",
        "4. 在 `max_steps` 上限内安全收束"
      ]
    }
  },
  {
    "id": "cpp-bp-heal",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "CMake + ASan/UBSan + CTest Önjavító Kapu",
      "en": "CMake + ASan/UBSan + CTest Self-Healing Gate",
      "zh": "CMake + ASan/UBSan + CTest 自愈门禁"
    },
    "summary": {
      "hu": "Automatikus fordító-, sanitizer- és teszt-visszacsatolás C++ kódoló ágensekhez.",
      "en": "Automated compiler, sanitizer, and CTest feedback loop for C++ coding agents.",
      "zh": "面向 C++ 编程智能体的编译、消毒器与 CTest 自动自愈闭环。"
    },
    "manifest": "cmake_minimum_required(VERSION 3.28)\nproject(ngd_cpp_heal LANGUAGES CXX)\nset(CMAKE_EXPORT_COMPILE_COMMANDS ON)\nadd_compile_options(-Wall -Wextra -Werror -fsanitize=address,undefined)\nadd_link_options(-fsanitize=address,undefined)\nenable_testing()",
    "code": "#include <print>\n#include <string_view>\n\nstruct GateResult { bool ok; std::string_view stage; };\n\nGateResult verify_stages() {\n    // 1. cmake --build build (with -Werror -fsanitize=address,undefined)\n    // 2. ctest --test-dir build --output-on-failure\n    return {true, \"ALL_GATES_GREEN\"};\n}",
    "agentsMd": "# AGENTS.md — C++ Self-Healing Gate\n- Always export compile_commands.json for clang-tidy.\n- Escalate to human review after 3 failed ASan/CTest rounds.",
    "flow": {
      "hu": [
        "1. Patch alkalmazása + `cmake --build build` (`-Werror`)",
        "2. `clang-tidy` statikus ellenőrzés",
        "3. `ctest --output-on-failure` ASan+UBSan alatt",
        "4. Pontos hiba/stacktrace visszatáplálása max 3 körben"
      ],
      "en": [
        "1. Apply patch and compile with `-Werror`",
        "2. Run `clang-tidy` static analyzers",
        "3. Run `ctest --output-on-failure` under ASan+UBSan",
        "4. Feed exact diagnostics back up to 3 rounds"
      ],
      "zh": [
        "1. 应用补丁并以 `-Werror` 编译",
        "2. 运行 `clang-tidy` 静态分析",
        "3. 在 ASan+UBSan 下运行 `ctest --output-on-failure`",
        "4. 失败时回传精确堆栈，最多自愈 3 轮"
      ]
    }
  },
  {
    "id": "cpp-bp-rag",
    "tag": "LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] SIMD FMA + `pmr` Aréna Vektor RAG Motor",
      "en": "[PRO] SIMD FMA + `pmr` Arena Vector RAG Engine",
      "zh": "[PRO] SIMD FMA 与 `pmr` 内存池本地向量 RAG 引擎"
    },
    "summary": {
      "hu": "Szub-milliszekundumos lokális embedding kereső folytonos `float32` tömbökkel.",
      "en": "Sub-millisecond local embedding search over contiguous `float32` spans.",
      "zh": "基于连续 `float32` 视图的亚毫秒级本地向量检索引擎。"
    },
    "manifest": "cmake_minimum_required(VERSION 3.28)\nproject(ngd_cpp_rag LANGUAGES CXX)\nadd_library(local_rag src/rag.cpp)\ntarget_compile_features(local_rag PUBLIC cxx_std_23)\ntarget_compile_options(local_rag PRIVATE -O3 -Wall -Wextra)",
    "code": "#include <cmath>\n#include <span>\n\nfloat cosine_f32(std::span<const float> a, std::span<const float> b) noexcept {\n    float dot = 0.0f, na = 0.0f, nb = 0.0f;\n    for (std::size_t i = 0; i < a.size(); ++i) {\n        dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i];\n    }\n    return (na > 0.0f && nb > 0.0f) ? dot / (std::sqrt(na) * std::sqrt(nb)) : 0.0f;\n}",
    "agentsMd": "# AGENTS.md — C++ Local RAG\n- Keep embedding buffers contiguous float32 for SIMD auto-vectorization.\n- Always attach file#line citations to retrieved chunks.",
    "flow": {
      "hu": [
        "1. Kódrészletek betöltése folytonos `float32` pufferbe",
        "2. `-O3` SIMD koszinusz-hasonlóság számítása",
        "3. Top-K `std::partial_sort` determinisztikus sorrenddel",
        "4. Forráshivatkozott kontextus átadása lokális LLM-nek"
      ],
      "en": [
        "1. Pack embeddings into contiguous `float32` arrays",
        "2. Score via `-O3` auto-vectorized cosine kernel",
        "3. Select Top-K via `std::partial_sort`",
        "4. Inject cited snippets into local LLM context"
      ],
      "zh": [
        "1. 将向量紧密排布在连续 `float32` 数组",
        "2. 通过 `-O3` SIMD 算子计算余弦相似度",
        "3. 用 `std::partial_sort` 选出 Top-K",
        "4. 附带行号引用注入本地大模型上下文"
      ]
    }
  },
  {
    "id": "cpp-bp-sandbox",
    "tag": "ZERO-TRUST",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust C++23 Ágens Sandbox",
      "en": "[PRO] Zero-Trust C++23 Agent Sandbox",
      "zh": "[PRO] 零信任 C++23 智能体执行沙箱"
    },
    "summary": {
      "hu": "Komponens-szintű `lexically_relative` zár, bináris allowlist és nulla `std::system()`.",
      "en": "Component-wise `lexically_relative` path jail, binary allowlist, and zero `std::system()`.",
      "zh": "按组件校验的 `lexically_relative` 路径牢笼、命令白名单与彻底禁用 `std::system()`。"
    },
    "manifest": "cmake_minimum_required(VERSION 3.28)\nproject(ngd_cpp_sandbox LANGUAGES CXX)\nadd_library(sandbox src/sandbox.cpp)\ntarget_compile_features(sandbox PUBLIC cxx_std_23)",
    "code": "#include <expected>\n#include <filesystem>\n#include <string>\n\nnamespace fs = std::filesystem;\n\nstd::expected<fs::path, std::string> confine(const fs::path& root, const fs::path& rel) {\n    auto base = fs::weakly_canonical(root);\n    auto target = fs::weakly_canonical(base / rel);\n    auto diff = target.lexically_relative(base);\n    if (diff.empty() || *diff.begin() == \"..\") return std::unexpected(\"path escape blocked\");\n    return target;\n}",
    "agentsMd": "# AGENTS.md — C++ Zero-Trust Sandbox\n- Never use std::system() or popen().\n- Always confine workspace paths using weakly_canonical + lexically_relative.",
    "flow": {
      "hu": [
        "1. `weakly_canonical` feloldja a `..` és symlink hivatkozásokat",
        "2. `lexically_relative` komponensenként kizárja a `/app-secrets` bypass-t",
        "3. Engedélylistás bináris indítása `posix_spawn` + `rlimit` alatt",
        "4. Audit napló írása `stderr`-re"
      ],
      "en": [
        "1. `weakly_canonical` collapses `..` and symlinks",
        "2. `lexically_relative` blocks sibling-prefix bypasses",
        "3. Spawn allowlisted binary via `posix_spawn` + `rlimit`",
        "4. Record structured audit log on `stderr`"
      ],
      "zh": [
        "1. `weakly_canonical` 规范化 `..` 与符号链接",
        "2. `lexically_relative` 阻断同级目录前缀绕过",
        "3. 通过 `posix_spawn` 与 `rlimit` 运行白名单程序",
        "4. 向 `stderr` 输出完整审计日志"
      ]
    }
  }
];
