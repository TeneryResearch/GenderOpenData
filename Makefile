CKAN_VERSION=2.10.9
BASE_VERSION=${CKAN_VERSION}

build:
	docker compose build

web:
	docker compose up web -d
web-build:
	docker compose build web
web-build-nc:
	docker compose build --no-cache web
web-bash:
	docker compose exec web bash
datapusher:
	docker compose up datapusher


# container commands
paster:
	docker compose exec web paster --plugin=ckan
db-init:
	docker compose exec web paster --plugin=ckan db init
db-upgrade:
	docker compose exec web paster --plugin=ckan db upgrade
rebuild-index:
	docker compose exec web paster --plugin=ckan search-index rebuild -r
issues-init:
	docker compose exec web paster --plugin=ckanext-issues issues init_db


# ckan
ckan:
	podman build --platform=linux/amd64 --build-arg CKAN_VERSION=${CKAN_VERSION} -t docker.io/cwradvocacy/ckan:latest -t docker.io/cwradvocacy/ckan:${BASE_VERSION} contrib/ckan

ckan-publish:
	docker push cwradvocacy/ckan:latest
	docker push cwradvocacy/ckan:${BASE_VERSION}

# db
db:
	podman build --platform=linux/amd64 -t docker.io/cwradvocacy/ckan-db:latest -t docker.io/cwradvocacy/ckan-db:${BASE_VERSION} contrib/postgresql

db-publish:
	docker push cwradvocacy/ckan-db:latest
	docker push cwradvocacy/ckan-db:${BASE_VERSION}

# datapusher
datapusher-build:
	podman build --platform=linux/amd64 -t docker.io/cwradvocacy/ckan-datapusher:latest -t docker.io/cwradvocacy/ckan-datapusher:${BASE_VERSION} contrib/ckan-datapusher

datapusher-publish:
	docker push cwradvocacy/ckan-datapusher:latest
	docker push cwradvocacy/ckan-datapusher:${BASE_VERSION}

# genderopendata
genderopendata-build:
	podman build --platform=linux/amd64 -t docker.io/cwradvocacy/genderopendata:latest -t docker.io/cwradvocacy/genderopendata:${BASE_VERSION} ./
genderopendata-publish:
	docker push cwradvocacy/genderopendata:latest
	docker push cwradvocacy/genderopendata:${BASE_VERSION}


# all
all:
	make ckan
	make db
	make datapusher-build
	make genderopendata-build

publish:
	make ckan-publish
	make db-publish
	make datapusher-publish
	make genderopendata-publish

all-publish:
	make all
	make publish


# node
landing-install:
	pnpm --dir contrib/landing install

landing-dev:
	pnpm --dir contrib/landing dev

landing-build:
	pnpm --dir contrib/landing build

landing-preview:
	pnpm --dir contrib/landing preview

landing-deploy:
	cd contrib/landing && pnpm run deploy

landing-publish:
	make landing-build
	make landing-deploy
