function projetos(section) {
  section.innerHTML = `<header>
      <h2>Projetos</h2>
    </header>
    <div class="content">

        <div class="card">
          <h3>EducaChain (Ideathon UNICEF)</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/educachain-demo.jpg" alt="Tela da demonstração do EducaChain" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/unicefChallenge" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
              <a href="https://unicef-challenge-pink.vercel.app" target="_blank" rel="noopener noreferrer" title="Ver demonstração">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 3c5.392 0 9.878 3.88 10.819 9-.94 5.12-5.427 9-10.819 9-5.392 0-9.878-3.88-10.819-9C2.121 6.88 6.608 3 12 3zm0 16a9.005 9.005 0 0 0 8.777-7 9.005 9.005 0 0 0-17.554 0A9.005 9.005 0 0 0 12 19zm0-2.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                </svg>
              </a>
            </div>
          </div>
          <p>Prova de conceito de blockchain como infraestrutura para a educação: certificados de conclusão registrados onchain, avaliação da qualidade de ensino e incentivos em token (EDU) para alunos e professores. A demonstração simula o contrato no navegador e permite alternar entre os papéis de plataforma, escola, professor e aluno.</p>
          <p>Solidity - ERC-20 / ERC-3643 - Go - JavaScript</p>
        </div>

        <div class="card">
          <h3>Integrados Fintech (Arquitetura Hub & Spoke)</h3>
          <div class="img-wrapper">
            <img src="./assets/images/Languages/Java.png" alt="Ícone Java Spring Boot 3" style="width: 8rem; height: 8rem; object-fit: contain; margin: 1.5rem auto; display: block;" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/INTEGRATE_SERVICES_JAVA_API" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Refatoração e documentação de uma arquitetura para um hub bancário multi-tenant. Integração de ambientes, modelagem de dados e controle de versionamento do banco de dados utilizando migrations com Flyway.</p>
          <p>Java - Spring Boot 3 - PostgreSQL - Node.js - Flyway</p>
        </div>

        <div class="card">
          <h3>TCC: ERP para Lanchonete e Delivery</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/tcc-demo.jpg" alt="Painel de vendas da demonstração do ERP" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/tcc-demo" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Trabalho de Conclusão de Curso: sistema de gestão que integra pedidos de balcão e delivery, fila da cozinha, aplicativo do entregador com confirmação por PIN, estoque por ficha técnica, financeiro e permissões por perfil com trilha de auditoria. A demonstração tem acesso rápido para cada perfil.</p>
          <p>Python - Django REST - PostgreSQL - Next.js - TypeScript - Docker</p>
        </div>

        <div class="card">
          <h3>Meu Portfólio</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/portFinal.png" alt="Imagem ilustrativa do projeto de portfólio" style="max-width: 50%; height: auto;" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/Curriculo" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path
                    d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z"
                    fill="rgba(255,255,255,1)"
                  />
                </svg>
              </a>
              <a href="https://curriculo-lemon-mu.vercel.app" target="_blank" rel="noopener noreferrer" title="Ver Projeto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path
                    d="M12 3c5.392 0 9.878 3.88 10.819 9-.94 5.12-5.427 9-10.819 9-5.392 0-9.878-3.88-10.819-9C2.121 6.88 6.608 3 12 3zm0 16a9.005 9.005 0 0 0 8.777-7 9.005 9.005 0 0 0-17.554 0A9.005 9.005 0 0 0 12 19zm0-2.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
                  />
                </svg>
              </a>
            </div>
          </div>
          <p>
            O site desenvolvido para exibição pessoal e conteúdo intelectual.
          </p>
          <p>HTML - CSS - JS</p>
        </div>

        <div class="card">
          <h3>Blockchain</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/blockchain.jpeg" alt="Imagem do projeto Blockchain" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/blockchain" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Projeto de estudos em blockchain com smart contracts em Solidity, integração off-chain com TypeScript e scripts em Python.</p>
          <p>Solidity - TypeScript - Python - JavaScript</p>
        </div>

        <div class="card">
          <h3>nu26 — Preparatório para teste técnico</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/nu.jpeg" alt="Imagem do projeto nu26" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/nu26" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Projetos preparatórios para teste técnico, abordando análise de dados e machine learning com Jupyter Notebook e Python.</p>
          <p>Python - Jupyter Notebook - Pandas</p>
        </div>

        <div class="card">
          <h3>Algorithmes</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/leetcode.jpeg" alt="Imagem do projeto Algorithmes" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/Algorithmes" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Coleção de algoritmos e estruturas de dados implementados em múltiplas linguagens de programação.</p>
          <p>Python - Java - PHP - C - C#</p>
        </div>

        <div class="card">
          <h3>Projeto de processamento de letras em imagens</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/processamentodeletras.jpeg" alt="Dashboard de processamento letras em imagens" style="max-width: 50%; height: auto;" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/pi-letters" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Projeto de reconhecimento de letras em imagens e manuscritas, com foco em diferenciar a letra "i" de outras letras, independentemente da forma como são escritas.</p>
          <p>Python - Pandas - Scikit-learn - numpy - joblib</p>
        </div>

        <div class="card">
          <h3>Stigler's Diet Problem</h3>
          <div class="img-wrapper">
            <img src="./assets/images/projects/stigler.jpeg" alt="Imagem do projeto Stigler's Diet Problem" />
            <div class="buttons">
              <a href="https://github.com/carlosbearzotti/atc-stigler_diet_problem" target="_blank" rel="noopener noreferrer" title="Repositório no Github">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/>
                </svg>
              </a>
            </div>
          </div>
          <p>Resolução de um dos primeiros problemas de otimização — Stigler's Diet Problem — utilizando programação linear com Python.</p>
          <p>Python - Jupyter Notebook</p>
        </div>
      </div>
      <a href="#projects" id="desafioBtn" class="button">Venha ver meus projetos</a>
    </div>`;
}

export { projetos };
