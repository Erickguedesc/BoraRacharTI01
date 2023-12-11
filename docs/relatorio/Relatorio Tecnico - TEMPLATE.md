# Informações do Projeto  
`TÍTULO DO PROJETO`  
Bora Rachar  
  
`CURSO`  
Engenharia de Software  
  
  
## Participantes  
  
> Caio Gabriel de Lima Leal  
> Erick Guedes de Carvalho  
> Felipe Augusto Moreira Correa  
> Júlia Medeiros Silva  
> Luís Gustavo Oliveira Costa  
> Matheus Caetano Rocha  
  
  
# Estrutura do Documento  
  
- [Informações do Projeto](#informações-do-projeto)  
  - [Participantes](#participantes)  
- [Estrutura do Documento](#estrutura-do-documento)  
- [Introdução](#introdução)  
  - [Problema](#problema)  
  - [Objetivos](#objetivos)  
  - [Justificativa](#justificativa)  
  - [Público-Alvo](#público-alvo)  
- [Especificações do Projeto](#especificações-do-projeto)  
  - [Personas e Mapas de Empatia](#personas-e-mapas-de-empatia)  
  - [Histórias de Usuários](#histórias-de-usuários)  
  - [Requisitos](#requisitos)  
    - [Requisitos Funcionais](#requisitos-funcionais)  
    - [Requisitos não Funcionais](#requisitos-não-funcionais)  
  - [Restrições](#restrições)  
- [Projeto de Interface](#projeto-de-interface)  
  - [User Flow](#user-flow)  
  - [Wireframes](#wireframes)  
- [Metodologia](#metodologia)  
  - [Divisão de Papéis](#divisão-de-papéis)  
  - [Ferramentas](#ferramentas)  
  - [Controle de Versão](#controle-de-versão)  
- [**############## SPRINT 1 ACABA AQUI #############**](#-sprint-1-acaba-aqui-)  
- [Projeto da Solução](#projeto-da-solução)  
  - [Tecnologias Utilizadas](#tecnologias-utilizadas)  
  - [Arquitetura da solução](#arquitetura-da-solução)  
- [Avaliação da Aplicação](#avaliação-da-aplicação)  
  - [Plano de Testes](#plano-de-testes)  
  - [Ferramentas de Testes (Opcional)](#ferramentas-de-testes-opcional)  
  - [Registros de Testes](#registros-de-testes)  
- [Referências](#referências)  
  
  
# Introdução  
  
  Vivemos em uma era em que o tempo se tornou um recurso valioso e cada vez mais escasso. Em um mundo moderno impulsionado pela tecnologia, a busca pela otimização permeia todas as esferas de nossas vidas. No entanto, mesmo com os avanços tecnológicos que tornam quase tudo mais conveniente, ainda nos deparamos frequentemente com situações que não foram tão automatizadas e/ou otimizadas como poderiam - e um exemplo disso é a divisão de despesas em nossas atividades sociais.  
  Imaginemos a seguinte situação: um indivíduo está desfrutando de um momento com amigos, seja em um restaurante, durante uma viagem ou em qualquer evento social. No entanto, quando chega o momento de dividir a conta, a diversão é rapidamente obscurecida pela complexidade desse ato aparentemente simples. Quem consumiu o quê, quanto cada um deve contribuir e como calcular isso de maneira justa, eficiente e rápida são dúvidas e problemas que tal pessoa inevitavelmente enfrentará no processo de divisão das despesas, e que, muito provavelmente, todos também já experimentaram em algum momento ao longo de suas vidas.  
  A experiência de dividir despesas em grupo frequentemente é um processo ineficaz, desconfortável e, em última análise, pode prejudicar o prazer vivido nesses momentos. É exatamente nesse ponto que a tecnologia pode desempenhar um papel significativo: através do desenvolvimento de uma solução inovadora, podemos eliminar as complexidades e incertezas associadas à divisão de gastos, permitindo que as pessoas desfrutem de suas experiências sociais sem preocupações financeiras.  
  Este projeto tem como objetivo criar uma aplicação web que aborda esse exato desafio. A intenção é oferecer uma ferramenta que permita aos grupos compartilhar e calcular despesas de maneira eficiente, transparente e rápida. Ao automatizar cálculos, simplificar registros e facilitar os pagamentos entre os participantes, a solução visa otimizar esse aspecto da vida social, permitindo que as pessoas se concentrem no que realmente importa: compartilhar momentos significativos com amigos, familiares e colegas e se divertir sem preocupações. Ao longo deste documento, exploraremos detalhadamente a visão, os objetivos e as especificações deste projeto. Nossa intenção é criar uma aplicação que não apenas simplifique a divisão de despesas, mas também aprimore a qualidade das interações sociais. Conduziremos uma análise aprofundada das necessidades do usuário, delinearemos os requisitos e restrições técnicas e, finalmente, apresentaremos uma visão clara do caminho a ser seguido para levar o projeto ao sucesso.  
  
  
## Problema  
  
  Como mencionado na introdução, a divisão de despesas em grupo de eventos sociais é uma tarefa comumente realizada de forma manual, sujeita a erros e potencialmente inconveniente. O processo atual é moroso e frequentemente baseado na memória dos envolvidos e no uso de calculadoras, tornando-se uma tarefa que pode atrapalhar o que deveriam ser momentos só de diversão e descontração. Além disso, a falta de clareza na divisão das despesas pode levar a conflitos e desconfortos entre os participantes, prejudicando a experiência social como um todo.  
  
  
## Objetivos  
  
### Objetivos gerais:  
> Automatizar o processo de divisão de despesas em grupo;  
> Simplificar o registro de despesas;  
> Facilitar os pagamentos entre os participantes.  
  
### Objetivos específicos:  
> Oferecer uma ferramenta que permita aos grupos compartilhar e calcular despesas de maneira eficiente, transparente e rápida;  
> Eliminar as complexidades e incertezas associadas à divisão de gastos;  
> Permitir que as pessoas desfrutem de suas experiências sociais sem preocupações financeiras.  
  
  
## Justificativa  
  
  Um dos papéis que o software e a tecnologia desempenham com maior proficiência é a automatização e a otimização de processos, principalmente tarefas repetitivas. Engenheiros de software frequentemente observam o mundo ao seu redor em busca de maneiras pelas quais a tecnologia pode melhorar situações e atividades cotidianas das pessoas. Este projeto surgiu da identificação de uma lacuna no processo de divisão de despesas em grupo. Após constatar que essa era uma dificuldade comum enfrentada por muitas pessoas, a equipe realizou entrevistas e pesquisas para confirmar a recorrência e o incômodo causado por essa situação.  
  Em cima disso, uma pesquisa realizada pelo Instituto Locomotiva em 2022 com mais de 2000 pessoas apontou que 70% dos brasileiros gastam mais de R$ 100 por mês com atividades sociais. Desse total, 40% gastam entre R$ 100 e R$ 200, 25% gastam entre R$ 200 e R$ 500 e 5% gastam mais de R$ 500, sendo as atividades mais comuns:  
  
> Sair para comer (53%);  
> Sair para beber (35%);  
> Ir ao cinema (29%);  
> Ir a shows ou eventos (25%);  
> Viajar (23%).  
  
  Esses dados demonstram que a divisão de despesas em grupo é uma atividade comum e envolve um volume significativo de dinheiro, reforçando a existência de um mercado e a relevância de um site que atue nesse contexto. Além disso, futuramente esses dados poderão ser utilizados também para implementar funcionalidades voltadas para nichos específicos - por exemplo, uma vez que a atividade mais comum (com uma margem significativa) é sair para comer, faria sentido que eventualmente os integrantes do projeto desenvolvessem funcionalidades integradas a bares, restaurantes, lanchonetes, etc.  
  
  
## Público-Alvo  
  
  O público-alvo ideal para esse projeto é composto por pessoas que gastam dinheiro com atividades sociais em grupo, seja com amigos ou familiares. Isso inclui pessoas de todas as idades, mas com maior concentração entre jovens e adultos com poder aquisitivo de baixo a moderado.  
  A escolha de jovens e adultos se baseia na maior participação dessas faixas etárias em atividades sociais em grupo, o que resulta em despesas compartilhadas mais frequentes. Além disso, essas faixas etárias geralmente estão mais familiarizadas com a tecnologia e são mais propensas a adotar aplicações para simplificar a divisão de despesas. A inclusão de pessoas com poder aquisitivo de baixo a moderado se deve à sensibilidade financeira que geralmente acompanha esse grupo. Pessoas com recursos financeiros mais limitados tendem a estar mais preocupadas em garantir que as despesas sejam divididas de maneira justa e equitativa, enquanto pessoas com maior poder aquisitivo mais alto podem não se preocupar tanto com pequenas diferenças nas despesas.  
  Alguns públicos-alvos específicos que devem ser considerados são:  
  
> Pessoas que saem para comer/beber em grupo recorrentemente;  
> Pessoas que viajam em grupo;  
> Pessoas que participam de atividades sociais corporativas;  
> Pessoas que moram em repúblicas ou casas compartilhadas.  
  
  
# Especificações do Projeto  
  
  As especificações do projeto representam a síntese de informações coletadas por meio de entrevistas, questionários e abordagens de design thinking, como mapas de possibilidades, mapas de stakeholders, elaboração de personas e histórias de usuários. Essas especificações detalhadas fornecem uma visão completa das necessidades, expectativas e funcionalidades essenciais que guiarão o desenvolvimento do projeto. Elas são a base sólida sobre a qual a solução será construída, garantindo que atenda com precisão aos requisitos dos usuários e aos objetivos do projeto.  
  
  
## Personas e Mapas de Empatia

![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/dfb73a35-66b6-48ca-8e1e-63bc700f58f5)

![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/c7fa65a6-edbf-4a71-b70b-fe15adaa5a9c)

![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/463d9afc-bbc5-4e50-abfb-79c399b36df0)

![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/06e8d527-5ea0-460a-8769-401067a01286)

![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/9180a83c-6e96-4d15-8621-048a6158b5ae)



## Histórias de Usuários

Com base na análise das personas formam identificadas as seguintes histórias de usuários:

### João Personaço
João Personaço e seus amigos decidiram sair para jantar em um restaurante chique para comemorar um aniversário. Depois de uma refeição deliciosa, chegou a hora de pagar a conta. Mariana estava convencida de que todos deveriam dividir igualmente, enquanto João e Carla consumiam menos. Lucas, que tinha escolhido o vinho mais caro da lista, ficou preocupado com a conta final. A discussão ficou acalorada, e eles acabaram calculando minuciosamente cada item para chegar a uma divisão justa, o que levou muito tempo, todo esse transtorno poderia ter sido evitado com uma simples divisão de comandas entre os participantes.
 - Desejo: Separar a comanda individual
 - Porque: Tomar ciência do consumo individual de cada um para chegar a uma conclusão justa de forma mais eficaz
 - Motivação: tornar os eventos entre amigos mais leves e menos caóticos na divisão de contas
 - Frustações: Desavenças desnecessárias entre amigos

### Maria Carolina
Maria Carolina, Pedro, Sofia, e Rafael trazem ingressos para um festival de música da cidade onde moram. Durante o evento, Sofia e Pedro decidiram comprar camisetas do festival, sem que os outros estivessem a par dessa decisão. Quando chegou a hora de dividir os custos do ingresso e das camisetas, Rafael e Maria ficaram chateados, alegando que não deveriam ter que pagar por itens que não queriam. A discussão contínua até que eles concordaram em dividir apenas os custos dos ingressos.
 - Desejo: Que todos fossem cientes, simultaneamente do que estava sendo comprado
 - Porque: Para que todos dividissem e pagassem sabendo o que estavam pagando
 - Motivação: Tornar a divisão de contas mais transparente
 - Frustração: Duas pessoas quase foram lesadas financeiramente por coisas que não compraram devido a falta de transparência

### Pedro
Três amigos, André, Carla e Pedro, planejaram uma viagem de fim de semana para a praia. André sugeriu que eles alugassem uma casa para ficar, enquanto Carla e Pedro preferiam acampar para economizar dinheiro. Quando voltaram, começou uma discussão sobre como dividir os custos da viagem. André alegou que a casa era mais cara e queria uma divisão proporcional, enquanto Carla e Pedro insistiam em dividir igualmente. A discussão sobre a divisão dos gastos quase arruinou a amizade deles.
 - Desejo: que os gastos fossem divididos de forma proporcional
 - Porque: para que ficasse mais justo para com as pessoas que contribuíram mais ao evento
 - Motivação: A discussão que, por um desentendimento financeiro acarretou no quase fim de uma amizade
 - Frustração: A injusta divisão

### Fernanda 
Fernanda queria dar uma festa surpresa de despedida, para o aniversário de seu amigo Marcos. Ela gastou tempo e dinheiro preparando a festa, comprando decorações, bolos e presentes. Quando chegou a hora de cobrar os amigos pelos custos da festa, houve discórdias. Alguns questionaram que Clara estava sendo muito exigente e que ela deveria arcar com os custos sozinha, enquanto outros estavam querendo contribuir. A amizade de Clara com alguns dos amigos ficou abalada após uma discussão. 
 - Desejo: Fazer uma festa legal para um amigo com a contribuição de todos
 - Porque: Somos amigos a muito tempo e achei que todos estivessem de acordo em contribuir
 - Motivação: Fazer uma festa surpresa para um amigo
 - Frustração: transparecer os custos da festa para todos

### Maria Santos

Em um evento social comum, um grupo animado de amigos decidiu sair para comemorar a vaga de emprego que Maria Santos acabara de conseguir, nisso todos foram servidos com diversas refeições durante aquela noite. No entanto, Lucas, que tinha um apetite voraz, havia pedido uma pizza grande para si mesmo, estava preocupado com a ideia de pagar a mesma quantia que os outros, que tinham comido menos. Ele queria que cada um pagasse sua parte justa, com base no que havia consumido. Todos concordaram que a ideia era muito boa, mas não haviam separado comandas individuais para organizar e gerir os custos de cada um na mesa.
 - Desejo: estabelecer uma comanda individual
 - Porque: Para organizar e gerir melhor os custos de cada um na mesa
 - Motivação: A falta de proporcionalidade entre o que eles comeram e o que iriam pagar caso dividissem igualmente
 - Frustração: A falta de praticidade da divisão e a dificuldade da gestão dos gastos


## Requisitos  
  
  Os requisitos são diretrizes essenciais que definem as funcionalidades e características de um projeto. Eles são fundamentais para orientar o desenvolvimento e garantir que a solução atenda às necessidades dos usuários e aos objetivos do projeto. Os requisitos funcionais e não-funcionais estão dispostos nas duas tabelas abaixo:  
  
  
### Requisitos Funcionais  
  
|   ID    | Descrição do Requisito                                | Prioridade |
|---------|-------------------------------------------------------|------------|
| RF-001  | Cadastro de usuário e de despesas                     | ALTA       |
| RF-002  | Cálculo automático da divisão equitativa das despesas | ALTA       |
| RF-003  | Registro de despesas associado a grupos específicos   | MÉDIA      |
| RF-004  | Criação de grupos para compartilhar despesas          | MÉDIA      |
| RF-005  | Histórico completo de despesas e pagamentos           | MÉDIA      |
| RF-006  | Notificações para lembretes e atualizações            | BAIXA      |
| RF-007  | Realização de pagamentos diretos entre usuários       | BAIXA      |
| RF-008  | Geração de estatísticas e relatórios                  | BAIXA      |
  
  
### Requisitos Não-Funcionais  
  
|   ID    | Descrição do Requisito                                                                     | Prioridade |
|---------|--------------------------------------------------------------------------------------------|------------|
| RNF-001 | Postagem em um ambiente acessível publicamente na Internet (Repl.it, GitHub Pages, Heroku) | ALTA       |
| RNF-002 | O site deverá ser responsivo                                                               | ALTA       |
| RNF-003 | Segurança de dados com criptografia robusta                                                | ALTA       |
| RNF-004 | Tempo de resposta rápido para uma experiência fluída                                       | ALTA       |
| RNF-005 | Compatibilidade com os principais navegadores do mercado                                   | MÉDIA      |
| RNF-006 | Interface de usuário intuitiva                                                             | MÉDIA      |
| RNF-007 | Disponibilidade elevada (baixo tempo de inatividade)                                       | BAIXA      |
| RNF-008 | Escalabilidade para acomodar mais usuários                                                 | BAIXA      |
| RNF-009 | Adaptação a diferentes regiões e moedas                                                    | BAIXA      |
  
  
## Restrições  
  
O projeto está restrito pelos itens apresentados na tabela a seguir.  
  
| ID     | Restrição |
| ------ | --------------------------------------------------------------------------------------------- |
| RE-01  | O prazo de desenvolvimento é fixo, e o projeto deve ser entregue até o final do semestre letivo (dezembro de 2023). |
| RE-02  | A equipe de desenvolvimento está restrita a recursos internos da universidade, sem a possibilidade de contratar terceiros. |
| RE-03  | A aplicação deve ser desenvolvida para funcionar em navegadores da web modernos, excluindo versões mais antigas que não sejam amplamente suportadas. |
| RE-04  | O site deve atender a regulamentações de privacidade de dados e segurança de informações vigentes, seguindo todas as leis e regulamentos aplicáveis. |
| RE-05  | Não será possível implementar um módulo de backend completo devido a restrições de recursos e tempo. Portanto, o site se restringirá às tecnologias básicas de web no frontend. |
  
Essas restrições definem os limites e as condições dentro das quais o projeto deve ser executado, garantindo que o desenvolvimento seja controlado e cumpra as restrições definidas.  
  
  
# Projeto de Interface  
  
  Neste primeiro estágio de desenvolvimento e criação de um protótipo para nosso projeto, entre as diversas ideias discutidas pela equipe durante as reuniões semanais de brainstorming, chegamos à ideia final de que a primeira versão do projeto seria simplificada para facilitar a familiarização dos clientes. O objetivo é oferecer um site de fácil utilização para a divisão de despesas ao final de um encontro ou viagem, introduzindo novas ideias e funções mais complexas nas futuras versões do projeto.  
  
  
## User Flow  
  
  Na figura a seguir, apresentamos a interação do usuário no projeto, detalhando cada uma das telas e como acessá-las. As funcionalidades de cada tela serão descritas em detalhes no tópico de Wireframes. Para acessar o projeto interativo, visite: https://www.figma.com/proto/LXzQTbb5SivL6u0yssUJuf/Bora-Rachar?type=design&node-id=1-39&t=TZm1m9Z4NIOFOHNr-1&scaling=min-zoom&page-id=0%3A1&starting-point-node-id=1%3A39&mode=design.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/faa26849-097c-4354-b71c-c10d9ad8da84)
  
  
## Wireframes  

  De acordo com o quadro de interação do projeto apresentado anteriormente, as telas do sistema serão explicadas detalhadamente nas seções a seguir. Todas as telas principais do projeto seguem uma estrutura padrão, conforme mostrado na imagem, dividindo-se em três partes:  
 - Cabeçalho/Header: Nesta área da tela, será exibida a logo do projeto que servirá também como botão interativo disfarçado, que ao ser clicado na logo, levará o usuário de volta à tela inicial do sistema, e também o botão de menu.  
 - Conteúdo principal/Main: Aqui, serão apresentadas todas as informações essenciais para o bom uso do sistema.  
 - Rodapé da Página/Footer: Nesta seção, serão listados os termos e licenças do sistema, disponíveis para os usuários que desejarem obter mais informações sobre o projeto e o controle do uso de suas informações fornecidas ao sistema.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/cdc147cd-c60d-44cd-b2bd-aceebee0cb7f)  
  
  
## Página Inicial:  
  
  A tela inicial do projeto oferece ao usuário duas opções: ao clicar no botão central, ele será direcionado à tela de login. Caso o usuário ainda não tenha uma conta, ele poderá selecionar a opção "Criar conta". A segunda opção apresentada na tela inicial é o botão de menu, localizado no canto superior direito da página.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/5b70eb32-5557-4aaf-9e78-6eec9477f535)  
  
  
## Menu:  
  
  Ao clicar no botão de menu, o usuário é direcionado a uma tela que apresenta quatro opções:  
  
> Opção "Home", que o leva de volta à página inicial do projeto.  
> Opção "Conta", que permite que o usuário visualize os dados cadastrados ao criar sua conta no projeto.  
> Opção "Histórico", que exibe as divisões anteriores realizadas pelo usuário no sistema.  
> Opção "Nova divisão", que leva o usuário a uma nova tela onde ele poderá preencher os valores gastos e a quantidade de pessoas envolvidas na nova divisão.  
  
   ![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/97b73860-367c-458e-8c13-1770bd5a425d)  
  
  
## Login:
  
  Na tela de página inicial, ao clicar no botão principal, o usuário é direcionado a uma tela de login onde deve inserir seu email e senha cadastrados durante a criação da conta.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/0c34a72d-51ae-4641-aa23-044125263eba)  
  
  
## Criar conta:  
  
  Caso o usuário ainda não tenha uma conta, na tela de login, ele terá a opção "Criar conta", que o levará a uma tela onde poderá preencher seus dados de nome de usuário, email e senha.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/6d56577a-c37b-46be-ba33-6b237b5dcf33)  
  
  
## Histórico e nova divisão:  
  
  Após fazer login ou criar uma conta, a próxima tela apresentada ao usuário permitirá que ele visualize seu histórico de divisões feitas no sistema ou inicie uma nova divisão.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/7eadbabc-115d-4755-90a6-9f791052b084)  
  
  
## Comanda geral:  
  
  Na tela de comanda geral, o usuário verá a quantidade de pessoas envolvidas na divisão, com a opção de adicionar novos participantes. Além disso, serão listados os gastos coletivos, como taxa de serviço cobrada pelo restaurante ou produtos consumidos em conjunto, com a possibilidade de adicionar mais itens.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/05fed829-ba6d-4941-9076-7d0b5c66eaa1)  
  
  
## Comanda individual:  
  
  Ao clicar em um participante da lista na tela de comanda geral, o usuário será direcionado à tela de comanda individual, que mostrará detalhadamente os gastos do participante selecionado, bem como a opção de adicionar itens, atribuindo o valor do item apenas à pessoa selecionada dessa vez.  
  
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/235d37fd-77aa-4f44-bce4-3986b4685818)  
  
  
# Metodologia  
  
  Durante as primeiras reuniões do grupo, decidimos inicialmente focar no preenchimento e finalização dos quadros no Miro da equipe. Isso nos permitiu listar todas as ideias, facilitando a decisão sobre quais deveriam ser implementadas na primeira versão do protótipo, quais deveriam ser guardadas para versões futuras e quais deveriam ser descartadas. Além disso, o Miro nos auxiliou a compreender o problema a ser solucionado e a encontrar maneiras de facilitar a vida dos usuários em relação a esse problema.  
  Após listar as ideias dos membros do grupo e compreender o problema a ser resolvido, passamos para a fase de divisão de tarefas no grupo.  
  
  
## Divisão de papéis  
  
  Entre os integrantes do grupo, definimos a seguinte divisão de papéis:  
  
> Caio Lima e Matheus Caetano foram responsáveis pela documentação técnica do projeto.  
> Erick Guedes e Felipe Augusto ficaram encarregados da organização do Miro do projeto e da criação de personas.  
> Júlia Medeiros e Luís Gustavo foram responsáveis pela elaboração e criação da interface do projeto.  
  
  Apesar da divisão de papéis, optamos por trabalhar com apoio mútuo entre os membros do grupo em todas as etapas do projeto.  
  
  
## Ferramentas

| Ambiente  | Plataforma              |Link de Acesso |
|-----------|-------------------------|---------------|
|Processo de Design Thinkgin  | Miro | [ https://miro.com/XXXXXXX](https://miro.com/app/board/uXjVMj0ughU=/?share_link_id=153669332049 ) | 
|Repositório de código | GitHub | [https://github.com/XXXXXXX](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/blob/master/docs/relatorio/Relatorio%20Tecnico%20-%20TEMPLATE.md ) | 
|Protótipo Interativo | Figma | [https://figma.com/XXXXXXX](https://www.figma.com/file/LXzQTbb5SivL6u0yssUJuf/Bora-Rachar?type=design&node-id=0%3A1&mode=design&t=gUOSmqNnHepnn6rW-1) | 
  
  As ferramentas utilizadas no projeto foram selecionadas com base em pesquisas e recomendações. Por exemplo, a ferramenta utilizada na criação do protótipo interativo, o "Figma", foi escolhida após uma pesquisa para garantir o melhor resultado.  
  
  Além das ferramentas citadas acima, também utilizamos outras ferramentas para auxílio, por exemplo o Microsoft Teams como ferramenta de comunicação durante as reuniões do grupo, o canva para auxílio na edição de imagens e criação de templates.  
  
  
## Controle de Versão  
  
O repositório do projeto no GitHub, neste primeiro estágio, possui todos os seus arquivos localizados na pasta "docs". Esta pasta está subdividida em três subpastas a serem preenchidas:  
  
> "apresentacao": Nesta subpasta, serão encontrados os slides e os PDFs utilizados na apresentação do projeto.  
> "concepcao": Na subpasta "concepcao", estão armazenados o template do Miro do projeto e o link para o protótipo interativo.  
> "relatorio": A subpasta "relatorio" é destinada ao relatório técnico do projeto, que detalha todas as suas etapas, desde o brainstorming inicial de ideias até o relatório técnico final do projeto.  
  
O projeto segue a seguinte convenção para o nome de branchs:  
  
> "master": versão estável já testada do software  
> "unstable": versão já testada do software, porém instável  
> "testing": versão em testes do software  
> "dev": versão de desenvolvimento do software  
  
Quanto à gerência de issues, o projeto adota a seguinte convenção para etiquetas:  
  
> bugfix: uma funcionalidade encontra-se com problemas  
> enhancement: uma funcionalidade precisa ser melhorada  
> feature: uma nova funcionalidade precisa ser introduzida  


# Projeto da Solução

Nesta seção vamos apresentar as ferramentas e tecnologias usadas pela equipe de desenvolvimento do projeto Bora Rachar e os detalhes da arquitetura do projeto. 

## Tecnologias Utilizadas

Inicialmente, em nosso projeto utilizamos diversas ferramentas para o processo de criação dos protótipos interativos, para o gerenciamento do projeto de maneira remota e para a hospedagem do site. As ferramentas foram: Figma, para a criação do protótipo interativo; os sites Miro e Trello que foram usados para o gerenciamento do projeto; e o Vercel App para hospedagem do site. 

Posteriormente, já na construção do código utilizamos principalmente duas IDEs de desenvolvimento: o Visual Studio Code, que é uma plataforma gratuita desenvolvida pela Microsoft que suporta várias linguagens de programação e possui diversas outras funcionalidades que nos auxiliaram no processo de desenvolvimento do código. A outra plataforma utilizada pela equipe foi o Replit, que é uma IDE online, que, assim como o Visual Studio Code, permite a criação de códigos em diferentes linguagens. No entanto, sua maior utilidade nesse momento de desenvolvimento foi a criação do JSON server usado como local de armazenamento das informações do projeto. 

Dentro das IDEs de desenvolvimento escolhidas pela equipe, diferentes linguagens de programação, marcação e estilização precisaram ser usadas para que o projeto ficasse 100% funcional e responsivo. As principais linguagens usadas foram o HTML, que é uma linguagem de marcação; o JavaScript, que é uma das linguagens de programação mais conhecidas; e o CSS, linguagem utilizada na estilização do projeto. 

> User Flow do projeto
![image](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/bb8907a9-656a-44ae-9bf5-20d91b286190)


## Arquitetura da solução

> **Diagrama de Arquitetura**:
> 
> ![Diagrama de Arquitetura corte](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2023-2-ti1-2401100-borarachar/assets/144631825/a7718317-ee90-4b7f-9ecd-e2655a8a61fe)
)
> 
O projeto conta com os seguintes módulos e tecnologias:
- Navegador: Interface básica do sistema
  - Páginas Web: Conjunto de arquivos HTML, CSS, JavaScript e imagens que implementam as funcionalidades do sistema.
  - Local Storage: armazenamento mantido no Navegador, onde são implementados bancos de dados baseados em JSON. Sendo eles:
    - Users: local onde são armazenadas as informações de cadastro do usuário, como nome de usuário, e-mail, senha, telefone e foto de         perfil.
    - Products: local onde são armazenadas as informações dos produtos adicionados nas comandas, contendo o nome do produto, preço e os        membros consumidores.
    - Groups: local onde são armazenadas as informações dos grupos criados para divisão de contas, contendo o nome dos membros                 participantes do grupo.
- Google Maps API: plataforma que permite incorporar a visualização panorâmica do Street View diretamente no projeto Bora Rachar, permitindo os usuários explorarem os locais virtualmente.
- Google Charts API: é uma ferramenta da Google que ajuda a criar gráficos e visualizações de dados para sites e aplicativos.
- Hospedagem: local na Internet onde as páginas são mantidas e acessadas pelo navegador. Para o projeto, o local de hospedagem escolhido foi o Vercel App.

> Link para site hospedado no Vercel App: [https://borarachar.vercel.app/](https://borarachar.vercel.app/) 


# Avaliação da Aplicação

......  COLOQUE AQUI O SEU TEXTO ......

> Apresente os cenários de testes utilizados na realização dos testes da
> sua aplicação. Escolha cenários de testes que demonstrem os requisitos
> sendo satisfeitos.

## Plano de Testes

......  COLOQUE AQUI O SEU TEXTO ......

> Enumere quais cenários de testes foram selecionados para teste. Neste
> tópico o grupo deve detalhar quais funcionalidades avaliadas, o grupo
> de usuários que foi escolhido para participar do teste e as
> ferramentas utilizadas.
> 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Práticas e Técnicas de Testes Ágeis](http://assiste.serpro.gov.br/serproagil/Apresenta/slides.pdf)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)

## Ferramentas de Testes (Opcional)

......  COLOQUE AQUI O SEU TEXTO ......

> Comente sobre as ferramentas de testes utilizadas.
> 
> **Links Úteis**:
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)

## Registros de Testes

......  COLOQUE AQUI O SEU TEXTO ......

> Discorra sobre os resultados do teste. Ressaltando pontos fortes e
> fracos identificados na solução. Comente como o grupo pretende atacar
> esses pontos nas próximas iterações. Apresente as falhas detectadas e
> as melhorias geradas a partir dos resultados obtidos nos testes.


# Referências  
  
> Instituto Locomotiva. O consumo dos brasileiros em 2022. Instituto Locomotiva, 2022. Disponível em: https://ilocomotiva.com.br/wp-content/uploads/2023/01/O-consumo-dos-brasileiros-em-2022.pdf. Acesso em: 23 de setembro de 2023.  
