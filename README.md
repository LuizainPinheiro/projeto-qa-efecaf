# E-Fecaf Global — Monitoramento de Performance
## Comandos para executar o projeto

### 1. Parar qualquer container antigo
```bash
docker compose down
```

### 2. Subir todos os serviços
```bash
docker compose up -d
```

### 3. Verificar se todos estão rodando
```bash
docker compose ps
```

### 4. Rodar o teste de estresse (k6)
```bash
docker compose --profile stress run --rm k6
```

### 5. Acessar as interfaces

| Serviço      | URL                        | Login         |
|--------------|----------------------------|---------------|
| Grafana      | http://localhost:3000      | admin / admin |
| Prometheus   | http://localhost:9090      | sem login     |
| Alertmanager | http://localhost:9093      | sem login     |
| Node Exporter| http://localhost:9100      | sem login     |

### 6. Importar dashboards no Grafana
1. Acesse http://localhost:3000
2. Menu lateral → Dashboards → Import
3. Cole o ID **1860** → Load (dashboard Node Exporter Full)
4. Selecione a datasource "Prometheus" → Import
5. Repita com o ID **19665** (dashboard k6 Load Testing)

### 7. Verificar alertas no Prometheus
- Acesse http://localhost:9090/alerts
- Deve aparecer as regras definidas em alert_rules.yml
