import { topologyPage } from "@views/netflow-page"
import { Operator } from "@views/netobserv"
import { verifyResourceSVGLogo } from "@views/netobserv-logo"

describe("(OCP-87215) Gateway API owner metadata", { tags: ['Network_Observability'] }, function () {
    const gatewayNS = 'netobserv-gateway-test'
    const gatewayName = 'test-gateway-owner'
    before('any test', function () {
        cy.setAsClusterAdmin();
        cy.uiLoginDefaultUser();
            
        Operator.install()
        cy.checkStorageClass(this)
        Operator.createFlowcollector("FlowRTT")
        
        cy.adminCLI('oc apply -f cypress/fixtures/gateway-api.yaml')

        // Wait for pods to be ready
        cy.wait(5000)
        cy.adminCLI('oc wait --for=condition=Ready pod -l app=traffic-generator -n netobserv-gateway-test --timeout=120s', { timeout: 140000 })
        cy.adminCLI('oc wait --for=condition=Ready pod -l app=echo-server -n netobserv-gateway-test --timeout=120s', { timeout: 140000 })
    })

    beforeEach("navigate to topology view", function () {
        topologyPage.setupWithNamespaceFilter(gatewayNS)
    })

    it("(OCP-87215, kapjain) Gateway owner logo", function () {
        topologyPage.selectScopeGroup("owner")
        topologyPage.isViewRendered()

        // Retry until the Gateway owner node itself is rendered: other owners
        // in the namespace can appear first, and only the gateway's own flows
        // prove the data is ready for the logo assertion that follows.
        topologyPage.waitForTopologyData(`g[data-id*="o=Gateway.${gatewayName}"]`)

        cy.byTestID('search-topology-element-input').should('exist').clear().type(gatewayName)

        verifyResourceSVGLogo('Gateway', gatewayName)
    })

    afterEach("test", function () {
        // Unmount topology before resetting filters: clearing the namespace on this
        // page renders the whole cluster graph and can stall the Cypress runner.
        cy.visit('/')
        cy.clearNetobservLocalStorage()
    })

    after("all tests", function () {
        cy.adminCLI('oc delete -f cypress/fixtures/gateway-api.yaml --ignore-not-found', { failOnNonZeroExit: false, timeout: 120000 })
        Operator.deleteFlowCollector()
        cy.unsetAsClusterAdmin()
    })
})
