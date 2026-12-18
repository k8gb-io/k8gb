# GSLB ResourceRef Support

> For AI agents: the complete k8gb documentation index is at [https://www.k8gb.io/latest/llms.txt](<https://www.k8gb.io/latest/llms.txt>).

Starting from v0.15.0, k8gb introduces a much simpler way to link a GSLB resource to an Ingress object in Kubernetes. You no longer need to duplicate the Ingress configuration in your GSLB definition—instead, you can simply reference an existing Ingress. This makes your Ingress the single source of truth for application routing.

For **new** deployments, prefer [Gateway API](<https://gateway-api.sigs.k8s.io/>) resources (supported since v0.17.0). Kubernetes Ingress remains supported; Ingress NGINX itself was [retired in March 2026](<https://www.kubernetes.dev/blog/2025/11/12/ingress-nginx-retirement/>) and should not be chosen for greenfield installs.

K8GB supports the following ingress / gateway resources:

- [Kubernetes Ingress](<https://kubernetes.io/docs/concepts/services-networking/ingress/>)
- [Kubernetes LoadBalancer Service](<https://kubernetes.io/docs/concepts/services-networking/service/#loadbalancer>)
- [Istio Virtual Service](<https://istio.io/latest/docs/reference/config/networking/virtual-service/>)
- Gateway API Resources(available since **v0.17.0**):
- [HTTPRoute](<https://gateway-api.sigs.k8s.io/reference/api-types/httproute/>)
- [GRPCRoute](<https://gateway-api.sigs.k8s.io/reference/api-types/grpcroute/>)
- [TCPRoute](<https://gateway-api.sigs.k8s.io/guides/user-guides/tcp/>)
- [UDPRoute](<https://gateway-api.sigs.k8s.io/reference/api-types/udproute/>)
- [TLSRoute](<https://gateway-api.sigs.k8s.io/reference/api-types/tlsroute/>)

## 1\. Declaration by Name

The simplest way is to directly specify the name of the resource you want to reference in your GSLB. The namespace will be automatically taken from the GSLB’s namespace.

#### Ingress

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: playground-failover
  namespace: playground
spec:
  resourceRef:
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    name: playground-failover-ingress
```

#### LoadBalancer Service

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: playground-failover
  namespace: playground
  annotations:
    k8gb.io/hostname: "myapp.example.com"
spec:
  resourceRef:
    apiVersion: v1
    kind: Service
    name: playground-failover-lbservice
```

#### Istio Virtual Service

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: playground-failover
  namespace: playground
spec:
  resourceRef:
    apiVersion: networking.istio.io/v1
    kind: VirtualService
    name: playground-failover-virtualservice
```

#### GatewayAPI HTTPRoute

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: playground-failover
  namespace: playground
spec:
  resourceRef:
    apiVersion: gateway.networking.k8s.io/v1
    kind: HTTPRoute
    name: playground-failover-httproute
```

##### Routes attached to a ListenerSet

A route's `parentRefs` may point at a [ListenerSet](<https://gateway-api.sigs.k8s.io/guides/user-guides/listener-set/>) (`gateway.networking.k8s.io/v1`) instead of a Gateway. k8gb follows the ListenerSet's `spec.parentRef` to the Gateway it is attached to and reads that Gateway's addresses, exactly as for a route parented directly to the Gateway. This applies to every Gateway API route kind listed above.

```
apiVersion: gateway.networking.k8s.io/v1
kind: ListenerSet
metadata:
  name: tenant
  namespace: tenant
spec:
  parentRef:
    name: shared
    namespace: gateway-infra
  listeners:
    - name: app-443
      hostname: app.example.com
      port: 443
      protocol: HTTPS
      tls:
        mode: Terminate
        certificateRefs:
          - name: tls-app
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: app
  namespace: tenant
spec:
  parentRefs:
    - group: gateway.networking.k8s.io
      kind: ListenerSet
      name: tenant
  hostnames:
    - app.example.com
  rules:
    - backendRefs:
        - name: app
          port: 8080
---
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: app
  namespace: tenant
spec:
  resourceRef:
    apiVersion: gateway.networking.k8s.io/v1
    kind: HTTPRoute
    name: app
```

A route may reference several ListenerSets, or a ListenerSet and a Gateway, as long as they all resolve to the same Gateway. The experimental `XListenerSet` (`gateway.networking.x-k8s.io`) is not supported.

#### GatewayAPI GRPCRoute

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: playground-failover
  namespace: playground
spec:
  resourceRef:
    apiVersion: gateway.networking.k8s.io/v1
    kind: GRPCRoute
    name: playground-failover-grpcroute
```

#### GatewayAPI TCPRoute

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: failover-tcproute
  namespace: playground
  annotations:
    k8gb.io/hostname: gatewayapi-tcproute.cloud.example.com
spec:
  resourceRef:
    apiVersion: gateway.networking.k8s.io/v1alpha2
    kind: TCPRoute
    name: failover-tcproute
```

#### GatewayAPI UDPRoute

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: failover-udproute
  namespace: playground
  annotations:
    k8gb.io/hostname: gatewayapi-udproute.cloud.example.com
spec:
  resourceRef:
    apiVersion: gateway.networking.k8s.io/v1alpha2
    kind: UDPRoute
    name: failover-udproute
```

#### GatewayAPI TLSRoute

TLSRoute is supported in `gateway.networking.k8s.io/v1`, `gateway.networking.k8s.io/v1alpha2`, and `gateway.networking.k8s.io/v1alpha3`. Use `v1` for new deployments; the alpha versions are retained for compatibility with older Gateway API installations.

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: failover-tlsroute
  namespace: playground
spec:
  resourceRef:
    apiVersion: gateway.networking.k8s.io/v1
    kind: TLSRoute
    name: failover-tlsroute
```

## 2\. Declaration by Label

Alternatively, you can reference the ingress resource by label. This approach is useful when you need more flexibility—for example, in CI/CD pipelines. It is required that only one resource in the namespace matches the label; otherwise, k8gb will return an error.

Here we show only an example for Ingress resources, but the same applies for Istio and GatewayAPI integrations.

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: playground-failover
spec:
  resourceRef:
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    matchLabels:
      app: playground-failover
```

## 3\. Embedded Declaration (Legacy)

For backward compatibility, you can still use the original way where the Ingress configuration is embedded directly inside the GSLB resource. This method will continue to work, but we recommend switching to reference-based configuration for simpler management and to avoid configuration drift.

```
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: failover-playground-embedded
spec:
  ingress:
    ingressClassName: nginx
    rules:
      - host: failover-playground-embedded.cloud.example.com
        http:
          paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: frontend-podinfo
                port:
                  name: http
  strategy:
    type: failover
    dnsTtlSeconds: 5
    primaryGeoTag: "eu"
```

> **Note:** If the Ingress is created automatically by a GSLB resource, in addition to an ownerReference, it will also be marked with the label: `app.k8gb.io/managed-by: gslb`. This makes it easy to identify Ingresses managed by k8gb.
