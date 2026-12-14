export interface Technique {
  n: number;
  name: string;
  mobile: string;
  desktop: string;
}

/** As 10 técnicas de navegação aprovadas e como testar cada uma. */
export const TECHNIQUES: Technique[] = [
  { n: 1, name: 'Barra que encolhe ao rolar', mobile: 'Role qualquer aba para baixo: a barra perde os textos e diminui. Role para cima: ela volta.', desktop: 'Não se aplica (menu lateral fixo).' },
  { n: 2, name: 'Pílula flutuante de navegação', mobile: 'A barra inferior flutua com vidro fosco, afastada das bordas.', desktop: 'Substituída pelo menu lateral.' },
  { n: 3, name: 'Botão que cresce e vira menu', mobile: 'Toque no "+": ele cresce e mostra as ações rápidas.', desktop: 'Mesmo botão, no canto inferior direito.' },
  { n: 4, name: 'Deslizar entre abas', mobile: 'Em uma aba principal, deslize o dedo para os lados no meio da tela.', desktop: 'Use o menu lateral.' },
  { n: 5, name: 'Ícones que animam ao selecionar', mobile: 'Toque em outra aba: o ícone pula e fica mais forte.', desktop: 'Mesma animação no menu lateral.' },
  { n: 6, name: 'Busca na parte inferior', mobile: 'Toque na lupa ao lado da barra: a busca abre embaixo, acima do teclado.', desktop: 'Ctrl/Cmd + K abre a busca no centro.' },
  { n: 7, name: 'Menu lateral deslizante', mobile: 'Toque no ícone de menu ou arraste da borda esquerda (em uma aba principal).', desktop: 'Menu lateral fixo.' },
  { n: 8, name: 'Segurar para abrir atalhos', mobile: 'Segure o ícone de uma aba por cerca de 1 segundo.', desktop: 'Clique com o botão direito em um item do menu.' },
  { n: 9, name: 'Título que encolhe', mobile: 'Role a página: o título grande diminui e vira o título da barra superior.', desktop: 'Mesma animação.' },
  { n: 10, name: 'Deslizar para voltar', mobile: 'Em Dívidas > "Abrir tela de exemplo", arraste da borda esquerda para a direita.', desktop: 'Botão de voltar no topo.' },
];
