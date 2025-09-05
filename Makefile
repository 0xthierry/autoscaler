# Makefile for autoscaler project

.PHONY: help
help: ## Show available commands
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

.PHONY: dev
dev: ## Start development mode with watch
	npm run dev

.PHONY: build
build: ## Build the project
	npm run build

.PHONY: test
test: ## Run tests once
	npm run test:run

.PHONY: lint
lint: ## Run linter
	npm run lint

.PHONY: lint-fix
lint-fix: ## Fix linting issues
	npm run lint:fix

.PHONY: type-check
type-check: ## Run TypeScript type checking
	npm run type-check

.PHONY: check
check: type-check lint test ## Run all checks
	@echo "✅ All checks passed!"

.PHONY: run
run: build ## Build and run the project
	node dist/index.js