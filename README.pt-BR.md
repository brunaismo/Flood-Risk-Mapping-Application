# Mapeamento de Áreas de Risco de Inundação

🇺🇸 [English](README.md) | 🇧🇷 Português

Uma aplicação web desenvolvida como projeto acadêmico para a disciplina de Engenharia de Software. O projeto fornece um mapa interativo para visualização de áreas de risco de inundação e risco geológico, utilizando dados oficiais do Serviço Geológico do Brasil (SGB/CPRM).

A aplicação foi desenvolvida com o objetivo de fornecer uma interface simples e acessível para explorar áreas de risco e compreender sua distribuição geográfica.

> **Projeto Acadêmico:** Desenvolvido para fins educacionais e não substitui alertas oficiais ou serviços de emergência.

O projeto tem como foco:

* Visualização geográfica interativa
* Integração com serviços geográficos externos
* Funcionalidade baseada em localização
* Design web responsivo
* Apresentação clara de informações relacionadas a áreas de risco

---

## Funcionalidades

### Mapa Interativo de Áreas de Risco

A principal funcionalidade da aplicação é um mapa interativo desenvolvido com **Leaflet**.

O mapa apresenta informações geográficas relacionadas a áreas de risco de inundação fornecidas pelo SGB/CPRM.

Os usuários podem:

* Aumentar e diminuir o zoom
* Navegar pelo mapa
* Explorar áreas mapeadas
* Visualizar informações de risco geograficamente

### Localização do Usuário

A aplicação pode solicitar a localização geográfica do usuário por meio do navegador. Quando a permissão é concedida, a posição do usuário é exibida no mapa através de um marcador.

### Interface Responsiva

A interface foi desenvolvida para funcionar em diferentes tamanhos de tela, incluindo:

- Desktop
- Tablet
- Dispositivos móveis

### Integração com Dados Externos

A aplicação integra serviços geográficos fornecidos pelo **Serviço Geológico do Brasil (SGB/CPRM)** por meio do **Esri Leaflet**.

Isso permite que a aplicação exiba dados geográficos oficiais sem a necessidade de manter seu próprio banco de dados geográfico.

---

### Fonte dos Dados

As informações de risco exibidas pela aplicação são fornecidas pelo **Serviço Geológico do Brasil (SGB/CPRM)**. A aplicação não gera nem modifica as classificações oficiais de risco. Ela apenas fornece uma interface web para visualizar as informações geográficas disponibilizadas pelo serviço.

Para informações oficiais e recursos relacionados à prevenção de desastres, acesse:

[Serviço Geológico do Brasil — Prevenção de Desastres](https://www.sgb.gov.br/prevencao-de-desastres)
