// utils/waClient.js
const { Client, LocalAuth } = require('whatsapp-web.js');

let client = null;

const initWhatsapp = () => {
  console.log('WhatsApp initialization disabled for debugging');
  return null;
  
  // Uncomment below when debugging is done
  /*
  client = new Client({
    authStrategy: new LocalAuth()
  });

  client.on('qr', qr => {
    console.log('Scan QR Code:', qr);
  });

  client.on('ready', () => {
    console.log('WhatsApp client is ready!');
  });

  client.on('auth_failure', msg => {
    console.error('WhatsApp authentication failed:', msg);
  });

  client.initialize();
  */
};

const getClient = () => client;

module.exports = {
  initWhatsapp,
  getClient
};