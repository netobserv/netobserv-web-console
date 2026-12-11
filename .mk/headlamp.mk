##@ Headlamp
HEADLAMP_IMAGE ?= $(IMAGE_REGISTRY)/${IMAGE_ORG}/netobserv-headlamp-plugin
HEADLAMP_TAG ?= ${VERSION}

.PHONY: headlamp-plugin-image
headlamp-plugin-image: ## Build and push the headlamp plugin OCI image
	@echo "### Building the headlamp plugin image"
	$(OCI_BIN) build --ulimit nofile=20480:20480 ${OCI_BUILD_OPTS} -t ${HEADLAMP_IMAGE}:${HEADLAMP_TAG} -f Dockerfile.headlamp .
	@echo "### Pushing the headlamp plugin image"
	$(OCI_BIN) push ${HEADLAMP_IMAGE}:${HEADLAMP_TAG};

.PHONY: headlamp-plugin-image-tar
headlamp-plugin-image-tar: ## Build an image tar of the headlamp plugin
	@echo "### Building the headlamp plugin image for tar"
	$(OCI_BIN) build --ulimit nofile=20480:20480 ${OCI_BUILD_OPTS} -t ${HEADLAMP_IMAGE}:${HEADLAMP_TAG} -f Dockerfile.headlamp .
	mkdir -p ./out
	$(OCI_BIN) save -o out/image-headlamp.tar ${HEADLAMP_IMAGE}:${HEADLAMP_TAG}

.PHONY: headlamp-deploy
headlamp-deploy: ## Deploy headlamp+plugin on a running cluster, using helm
	@echo "### Deploying headlamp+plugin"
	helm repo add headlamp https://kubernetes-sigs.github.io/headlamp/
	helm upgrade --install headlamp headlamp/headlamp --set pluginsManager.enabled=true -n kube-system
	kubectl patch -n kube-system deployment headlamp --type strategic --patch '{"spec": {"template": {"spec": {"volumes": [{"name": "plugins-dir","emptyDir": null,"image": {"reference": "${HEADLAMP_IMAGE}:${HEADLAMP_TAG}", "pullPolicy": "Always"}}]}}}}'
	@echo "=> You can now run 'make headlamp-expose'"

.PHONY: headlamp-undeploy
headlamp-undeploy: ## Undeploy headlamp
	@echo "### Removing headlamp"
	helm uninstall headlamp -n kube-system

.PHONY: headlamp-expose
headlamp-expose: ## Expose Headlamp through port forwarding
	kubectl wait -n kube-system --timeout=60s --for condition=Available=True deployment headlamp
	@echo "Generating admin token:"
	kubectl create token headlamp -n kube-system
	@echo "🛰  READY! You can open http://localhost:8087/"
	kubectl port-forward svc/headlamp 8087:80 -n kube-system
