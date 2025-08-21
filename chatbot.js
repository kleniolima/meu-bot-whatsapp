// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js'); // Mudança Buttons
const client = new Client();
// serviço de leitura do qr code
client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});
// apos isso ele diz que foi tudo certo
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});
// E inicializa tudo 
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); // Função que usamos para criar o delay entre uma ação e outra

// Funil

client.on('message', async msg => {

    if (msg.body.match(/(Entrega|Boa|dia|tarde|Bom|oii|Oii|Olá|olá|oi|Ola|entrega|rodando)/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from,'Olá! '+ name.split(" ")[0] + 'Sou o assistente virtual de Klenio. Como posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n1 - Como funciona\n2 - Valores das entregas\n3 - Benefícios\n4 - Como aderir\n5 - Outras perguntas'); //Primeira mensagem de texto
        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(5000); //Delay de 5 segundos
    
        
    }




    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Fazemos entregas de segunda a sabado, das 8 as 18, diretamente pelo WhatsApp.\n\nConte com nosso serviço para transportar seus documentos e encomendas com confiança.\n\nFazemos serviço de farmacia, entrega de documentos, pequenos transportes por toda a cidade.\n\nAlém disso, temos uma ampla gama de benefícios, aqui seu produto é entregue com eficiencia e cuidado dentro do prazo');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'COMO FUNCIONA?\nÉ muito simples.\n\n1º Passo\nconfira o valor da entrega na tabela confira a minha disponibilidade para saber quanto tempo vai demorar.\n\n2º Passo\nApós confirmar o serviço você já terá acesso a nossa área exclusiva para começar seu atendimento na mesma hora.\n\n3º Passo\nSempre que precisar pode me ligar estou disponivel até as 18');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Obrigado pela confiança');


    }

    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Tabela de entregas:* R$6,00 taxa minima.\n\nAboboras = 9,00\n\n Água Fresca = 8,00\n\n Alto Boa Vista = 7,00\n\n Alto Pereira = 7,00\n\n Amazonas = 8,00\n\n Areão = 7,00\n\n Bairro Hamilton = 8,00\n\n Barreiro = 15,00\n\n Bela Vista = 8,00\n\n Betânia = 8,00\n\n Campestre = 8,00\n\n Caminho Novo = 7,00\n\n Centro = 6,00\n\n Clóvis Alvim I e II = 8,00\n\n Colina da Praia = 8,00\n\n Con.Retiro da Serra = 15,00\n\n Cond. Vila da Serra = 12,00\n\n Conceição = 12,00\n\n Esplanada Estação = 7,00\n\n Fênix = 10,00\n\n Gabiroba = 10,00\n\n Hospital Carlos Chagas = 7,00\n\n Hospital NS das Dores = 7,00\n\n Jardim das Oliveiras = 8,00\n\n Jardim dos Ypes = 10,00\n\n João XXIII = 10,00\n\n Juca Batista = 8,00\n\n Juca Rosa = 7,00\n\n Madre Maria = 9,00\n\n Machado = 9,00\n\n Nova Vista = 9,00\n\n Novo Amazonas = 8,00\n\n Para = 7,00\n\n Pedreira = 15,00\n\n Penha = 7,00\n\n Praia = 8,00\n\n Ribeira = 12,00\n\n Santa Ruth = 10,00\n\n Santa Tereza = 10,00\n\n São Bento = 8,00\n\n São Cristóvão = 8,00\n\n São Francisco = 8,00\n\n Valença = 8,00\n\n Vila Amélia = 7,00\n\n Vila São Joaquim = 7,00');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Se tiver duvidas sobre o preço de determinado bairro, me pergunte');
    }

    if (msg.body !== null && msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Com nossos serviços voce garante entregas rápidas,seguras e sem preocupações.\n\nTenha mais tempo com o que realmente importa, enquanto cuidamos da sua logistica com agilidade,confiança e preço justo.\n\nSuas entregas chegam dentro do prazo com responsabilidade no transporte,voce resolve seus envios sem sair do lugar, custo beneficio acessivel e eficiente, entregas sob demanda, quando e onde precisar');
        
        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Obrigado pela preferencia e confiança');

    }

    if (msg.body !== null && msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Você pode aderir aos nossos planos diretamente ou pelo WhatsApp.\n\nqualquer duvida só me chamar');


        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'ficou alguma duvida ? deixe sua mensagem');


    }

    if (msg.body !== null && msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Se você tiver outras dúvidas ou precisar de mais informações, por favor, ligue nesse whatsapp ');


    }








});