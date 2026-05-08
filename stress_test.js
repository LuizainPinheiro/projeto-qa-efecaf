import http from 'k6/http';
import { sleep } from 'k6';

// Configurações do teste de estresse
export const options = {
  stages: [
    { duration: '30s', target: 20 }, 
    { duration: '1m', target: 20 },  
    { duration: '20s', target: 0 },  
  ],
};

// Função principal que o k6 executa
export default function () {
  http.get('https://test.k6.io'); 
  sleep(1);
}