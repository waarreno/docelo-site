---
layout: ../layouts/Legal.astro
titulo: Política de Privacidade
descricao: Política de Privacidade do Docelo e do formulário de proposta do site.
---

O Docelo guarda todos os dados no computador de quem o usa: o autor do Programa não coleta, não recebe e não armazena dados de alunos, professores ou instituições. Os únicos dados recebidos pelo autor são os enviados voluntariamente pelo formulário de proposta deste site (item 10).

## 1. Papéis na LGPD

| Quem | Papel (Lei nº 13.709/2018) | O que faz |
| --- | --- | --- |
| Instituição de ensino | Controladora | Decide quais dados tratar e para quê; define a base legal; atende os titulares |
| Professor (Usuário) | Age em nome da Instituição | Insere e usa os dados no Programa, conforme as regras da Instituição |
| Wárreno Hendrick Costa Lima Guimarães (Titular do Programa) | Fornecedor do software; não é operador | Não tem acesso aos dados; só os trata se a Instituição os enviar em um atendimento de suporte (item 6) |

A base legal para tratar dados de alunos é definida pela Instituição, em regra a execução do contrato educacional e o cumprimento de obrigação legal ou regulatória (art. 7º, II e V, da LGPD).

## 2. Dados tratados no Programa

- **Instituição e professores:** nome, logotipo, endereço, disciplinas e turmas.
- **Alunos:** nome, matrícula, turma e os dados que a Instituição decidir cadastrar.
- **Vida acadêmica:** respostas lidas dos cartões, imagens digitalizadas dos cartões, notas, frequência e boletins.
- **Material didático:** questões, provas, simulados, planos, ementas, atas, atividades e apresentações.
- **Configuração:** parâmetros do Programa, código de licença e chaves de acesso a serviços de IA informadas pelo Usuário.

## 3. Onde os dados ficam

3.1. Em um banco de dados local na pasta de dados do usuário do Windows (`%LOCALAPPDATA%\Docelo`) e nos arquivos que o Usuário gerar ou salvar (Word, PowerPoint, PDF, Excel, cópias de segurança).

3.2. Não há servidor, nuvem ou conta do Docelo. Cada computador guarda apenas os dados nele inseridos.

## 4. Comunicações com a internet

O Programa funciona sem internet. Ele se conecta a serviços externos somente nos casos abaixo.

| Quando | Serviço | O que é enviado | Pode desativar? |
| --- | --- | --- | --- |
| Ao abrir (programa instalado) | GitHub, para verificar e baixar atualizações e a renovação da licença | Apenas a versão do Programa e o pedido de um arquivo de renovação com nome cifrado, que não identifica a licença nem a Instituição; o GitHub vê o endereço IP, como em qualquer acesso | Atualizações: sim, em Parâmetros → Atualizações. Renovação da licença: não, pois mantém a licença válida |
| Ao gerar conteúdo com IA, por ação do Usuário | Provedor escolhido pelo Usuário (Groq, DeepSeek ou OpenRouter) | O texto do pedido e o material selecionado (por exemplo, tópicos das aulas), com a chave do Usuário | Sim: é opcional e só ocorre quando o Usuário solicita |
| Ao buscar endereço pelo CEP, por ação do Usuário | ViaCEP | Somente o CEP digitado | Sim: basta digitar o endereço |

Nenhuma dessas comunicações inclui dados de alunos, salvo se o Usuário os colocar no texto enviado à IA, o que não se recomenda. O tratamento pelos provedores de IA segue as políticas desses provedores, que podem armazenar os pedidos ou usá-los conforme seus próprios termos.

## 5. Segurança

5.1. Licenças e atualizações são verificadas por assinatura digital, o que impede a instalação de versões adulteradas pela atualização automática.

5.2. A proteção dos dados locais depende do computador. A Instituição e o Usuário devem manter senha de acesso ao Windows, antivírus e sistema atualizados, e guardar as cópias de segurança em local protegido.

5.3. Em caso de perda ou furto de computador com dados de alunos, a Instituição, como controladora, avalia a necessidade de comunicar a ANPD e os titulares (art. 48 da LGPD).

## 6. Suporte

6.1. Se, em um atendimento, a Instituição enviar ao Titular do Programa arquivos com dados pessoais (por exemplo, uma cópia de segurança para análise de erro), o Titular os usará apenas para o atendimento, com sigilo, e os eliminará em até 30 dias após a conclusão.

6.2. Sempre que possível, o suporte será feito com dados fictícios ou anonimizados.

## 7. Retenção e eliminação

7.1. Os dados permanecem no computador enquanto a Instituição e o Usuário os mantiverem. O prazo de guarda de registros acadêmicos é definido pela Instituição, conforme a legislação educacional.

7.2. O Usuário pode excluir registros no próprio Programa. A desinstalação não apaga a pasta de dados, para evitar perdas; para eliminar tudo, basta excluir a pasta `%LOCALAPPDATA%\Docelo` e as cópias de segurança.

## 8. Direitos dos titulares

8.1. Alunos, professores e demais titulares exercem os direitos do art. 18 da LGPD (acesso, correção, eliminação, portabilidade, entre outros) **perante a Instituição**, que é a controladora.

8.2. O Programa permite consultar, corrigir, exportar e excluir os dados, o que facilita o atendimento desses pedidos.

## 9. Crianças e adolescentes

9.1. Se a Instituição cadastrar alunos menores de 18 anos, o tratamento deve observar o melhor interesse do menor (art. 14 da LGPD), sob responsabilidade da Instituição.

## 10. Este site e o formulário de proposta

10.1. O site do Docelo não usa cookies nem ferramentas de rastreamento ou publicidade, e hospeda as próprias fontes e imagens. Ao baixar o Programa, o arquivo é entregue pelo GitHub, que registra o endereço IP como em qualquer acesso.

10.2. Quando você envia o formulário **Solicitar proposta**, são coletados os dados que você informar: nome, cargo, instituição, e-mail, telefone ou WhatsApp, número de professores e mensagem.

10.3. Esses dados são usados somente para responder à solicitação, enviar a proposta e agendar uma demonstração. A base legal é o seu consentimento e a realização de procedimentos preliminares a um contrato (art. 7º, I e V, da LGPD). Eles não são vendidos, cedidos nem usados para publicidade de terceiros.

10.4. Os dados ficam armazenados no Supabase, em servidores localizados em São Paulo (Brasil), com acesso restrito ao Titular. São mantidos enquanto durar a negociação e por até 2 anos após o último contato, ou até que você peça a exclusão.

10.5. Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento, respondendo à mensagem recebida do Titular ou enviando um novo pedido pelo formulário.

## 11. Contato e alterações

11.1. Questões sobre o Programa e sobre os dados do formulário do site: pelo formulário **Solicitar proposta** ou em resposta à mensagem que você receber do Titular. Pedidos sobre dados pessoais de alunos e professores: encarregado (DPO) da Instituição.

11.2. Esta Política pode ser atualizada quando o Programa passar a se comunicar com outro serviço ou mudar a forma de tratar dados. A versão vigente acompanha o Programa, e mudanças relevantes serão comunicadas à Instituição.

Versão 1.0 — vigente a partir de 28 de novembro de 2026.
