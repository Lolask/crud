import axios from "axios";

const apiU = axios.create({
  baseURL: 'https://www.jussimarleal.com.br/apievento/public/usuarios',
});

export default apiU;