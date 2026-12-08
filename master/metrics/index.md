# Metrics

> For AI agents: the complete k8gb documentation index is at <https://www.k8gb.io/latest/llms.txt>.

K8GB exposes [Prometheus](https://prometheus.io/)-compatible metrics from the operator process on `k8gb.metricsAddress` (default `0.0.0.0:8080`, path `/metrics`).

When `k8gb.exposeMetrics` or `k8gb.serviceMonitor.enabled` is set, the chart creates a ClusterIP Service named `k8gb-metrics` with a single port `metrics` derived from `k8gb.metricsAddress` (port `8080` by default):

```
apiVersion: v1
kind: Service
metadata:
  name: k8gb-metrics
spec:
  type: ClusterIP
  ports:
  - name: metrics
    port: 8080
    protocol: TCP
```

With `k8gb.serviceMonitor.enabled: true`, the chart also installs a [ServiceMonitor](https://github.com/prometheus-operator/prometheus-operator/blob/main/Documentation/api-reference/api.md#servicemonitor) that scrapes the `metrics` port when [Prometheus Operator](https://github.com/prometheus-operator/prometheus-operator) is present in the cluster.

In addition to [controller-runtime](https://book.kubebuilder.io/reference/metrics.html) standard metrics, k8gb registers the following application metrics (`controllers/providers/metrics/prometheus.go`):

| Metric                                   | Type      | Description                                              | Labels                                                             |
| ---------------------------------------- | --------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| `k8gb_gslb_errors_total`                 | Counter   | Number of errors                                         | `namespace`, `name`                                                |
| `k8gb_gslb_healthy_records`              | Gauge     | Number of healthy records observed by k8gb.              | `namespace`, `name`                                                |
| `k8gb_gslb_reconciliation_loops_total`   | Counter   | Number of successful reconciliation loops.               | `namespace`, `name`                                                |
| `k8gb_gslb_service_status_num`           | Gauge     | Number of managed hosts observed by k8gb.                | `namespace`, `name`, `status`                                      |
| `k8gb_gslb_status_count_for_failover`    | Gauge     | Gslb status count for Failover strategy.                 | `namespace`, `name`, `status`                                      |
| `k8gb_gslb_status_count_for_geoip`       | Gauge     | Gslb status count for GeoIP strategy.                    | `namespace`, `name`, `status`                                      |
| `k8gb_gslb_status_count_for_roundrobin`  | Gauge     | Gslb status count for RoundRobin strategy.               | `namespace`, `name`, `status`                                      |
| `k8gb_infoblox_heartbeat_errors_total`   | Counter   | Number of k8gb Infoblox TXT record errors.               | `namespace`, `name`                                                |
| `k8gb_infoblox_heartbeats_total`         | Counter   | Number of k8gb Infoblox heartbeat TXT record updates.    | `namespace`, `name`                                                |
| `k8gb_infoblox_request_duration`         | Histogram | Duration of the HTTP request to Infoblox API in seconds. | `request`, `success`                                               |
| `k8gb_infoblox_zone_update_errors_total` | Counter   | Number of k8gb Infoblox zone update errors.              | `namespace`, `name`                                                |
| `k8gb_infoblox_zone_updates_total`       | Counter   | Number of k8gb Infoblox zone updates.                    | `namespace`, `name`                                                |
| `k8gb_endpoint_status_num`               | Gauge     | Number of targets in DNS endpoint.                       | `namespace`, `name`, `dns_name`                                    |
| `k8gb_runtime_info`                      | Gauge     | K8gb runtime info.                                       | `namespace`, `k8gb_version`, `go_version`, `arch`, `os`, `git_sha` |
| `k8gb_gslb_healthy_local_records`        | Gauge     | Number of local cluster IPs in healthy records.          | `namespace`, `name`, `geotag`                                      |

## OpenTracing

Optionally k8gb operator can expose traces in OpenTelemetry format to any available OTEL compliant tracing solution. Consult the [following page](https://www.k8gb.io/latest/traces/index.md) for more details.
