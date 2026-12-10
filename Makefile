# All checks run in CI (`make check`). Needs stylua, luacheck and luajit:
#   brew install stylua luacheck luajit
.PHONY: check format format-check lint test

check: format-check lint test

format:
	stylua .

format-check:
	stylua --check .

lint:
	luacheck .

test:
	luajit tests/run_tests.lua
