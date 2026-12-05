NAME := gpu-activity
DOMAIN := guilhermeivo.com.br

UUID := $(NAME)@$(DOMAIN)

SCHEMA_DIR := schemas
PO_DIR := po
BUILD_DIR := build
DIST_DIR := dist

PACKAGE := $(BUILD_DIR)/$(UUID).shell-extension.zip

.PHONY: all preview translate pack install enable disable uninstall clean

all: pack

node_modules/.package-lock.json: package.json
	npm install

$(DIST_DIR)/extension.js $(DIST_DIR)/prefs.js: node_modules/.package-lock.json *.ts
	npm run build

schemas/gschemas.compiled: schemas/org.gnome.shell.extensions.$(NAME).gschema.xml
	glib-compile-schemas $(SCHEMA_DIR)

translate:
	xgettext --from-code=UTF-8 --join-existing --language=JavaScript --output=$(PO_DIR)/$(UUID).pot *.ts
	for po in $(PO_DIR)/*.po; do \
		msgmerge --update "$$po" $(PO_DIR)/$(UUID).pot; \
	done

pack: $(DIST_DIR)/extension.js translate schemas/gschemas.compiled
	@cp -r po $(DIST_DIR)/
	@cp -r schemas $(DIST_DIR)/
	@cp -r icons $(DIST_DIR)/
	@cp metadata.json $(DIST_DIR)/

	mkdir -p $(BUILD_DIR)
	gnome-extensions pack \
		--force \
		--out-dir $(BUILD_DIR) \
		--podir $(PO_DIR) \
		--extra-source=icons \
		$(DIST_DIR)

install: pack
	gnome-extensions install --force $(PACKAGE)

enable:
	gnome-extensions enable $(UUID)

disable:
	gnome-extensions disable $(UUID)

uninstall:
	gnome-extensions uninstall $(UUID)

clean:
	@rm -f $(SCHEMA_DIR)/gschemas.compiled
	@rm -rf $(BUILD_DIR)
	@rm -rf $(DIST_DIR) node_modules
