import styles from '../css/LateralBar.module.css';

export const LateralBar = () => {
  const aside = document.createElement('aside');
  aside.className = styles.aside;

  const nav = document.createElement('nav');
  nav.className = styles.nav;
  
  const btnProducts = document.createElement('button');
  btnProducts.textContent = "Produtos";

  const btnSuppliers = document.createElement('button');
  btnSuppliers.textContent = "Fornecedores";

  nav.appendChild(btnProducts);
  nav.appendChild(btnSuppliers);
  aside.appendChild(nav);

  return aside
}