.PHONY: install start build benchmark clean help

help:
	@echo "study-remotion - Remotion video framework exploration"
	@echo ""
	@echo "Commands:"
	@echo "  make install    - Install dependencies"
	@echo "  make start      - Start preview server (http://localhost:3000)"
	@echo "  make build      - Render video to MP4"
	@echo "  make benchmark  - Run performance benchmark"
	@echo "  make clean      - Remove node_modules and build artifacts"
	@echo ""

install:
	npm install

start:
	npm start

build:
	mkdir -p out
	npm run build

benchmark:
	npm run benchmark

clean:
	rm -rf node_modules dist build .cache out
	rm -f *.mp4

.DEFAULT_GOAL := help
