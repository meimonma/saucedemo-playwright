📦 SauceDemo Playwright Automation Framework

📌 Sobre o projeto

Este projeto é um framework de automação de testes UI utilizando Playwright + TypeScript, baseado no site SauceDemo.

O objetivo é simular um fluxo real de e-commerce, cobrindo testes funcionais end-to-end com boas práticas de QA Automation.

🧪 Escopo dos testes
Fluxos automatizados:
Login de usuário
Adição de produtos ao carrinho
Validação de carrinho
Fluxo completo de checkout
Cenários negativos (validação de erros)

🧱 Arquitetura do projeto

O projeto segue o padrão Page Object Model (POM):

pages/
 ├── LoginPage
 ├── InventoryPage
 ├── CartPage
 ├── CheckoutPage

tests/
 ├── login.spec.ts
 ├── cart.spec.ts
 ├── checkout.spec.ts
✔ Benefícios dessa arquitetura:
Reutilização de código
Melhor manutenção
Separação de responsabilidades
Escalabilidade do framework

⚙️ Tecnologias utilizadas
Playwright
TypeScript
Node.js
GitHub Actions (CI/CD)
HTML Report (Playwright)

🚀 Como executar o projeto
1. Instalar dependências
npm install
2. Instalar browsers
npx playwright install
3. Rodar os testes
npm test
4. Abrir relatório
npm run report

📊 Relatórios

O projeto gera automaticamente:

HTML Report do Playwright
Screenshots em falhas
Vídeos em falhas
Trace de execução (debug)

⚡ CI/CD (GitHub Actions)

O pipeline executa automaticamente:

Instala dependências
Instala browsers
Executa testes
Valida build

📁 Local: .github/workflows/tests.yml

🧠 O que este projeto demonstra

✔ Conhecimento em automação UI
✔ Estrutura de framework profissional
✔ Uso de Playwright moderno
✔ CI/CD com GitHub Actions
✔ Boas práticas de QA
✔ Testes positivos e negativos
✔ Organização de código escalável

📸 Evidências

(Depois você pode adicionar prints aqui)

execução dos testes
relatório HTML
pipeline no GitHub Actions

🔥 Diferencial deste projeto

Este projeto não é apenas automação de testes.

Ele simula um ambiente real de QA em time de desenvolvimento, com:

arquitetura escalável
pipeline automatizado
relatórios de execução
separação clara de responsabilidades

📌 Autor

Mei Monma
QA Automation Engineer (em formação)

GitHub: [https://github.com/meimonma]