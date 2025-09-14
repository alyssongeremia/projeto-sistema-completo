import styles from '../css/Header.module.css';

export const Header = () => {
  const header = document.createElement('header');
  header.className = styles.header;

  const h1 = document.createElement('h1');
  h1.textContent = "Gerenciamento de produtos";
  h1.className = styles.h1;

  const button = document.createElement('button');
  button.textContent = "Exportar dados";
  button.className = styles.button;

  header.appendChild(h1)
  header.appendChild(button)
  return header;
}