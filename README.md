# Gravador SENS INT10 · RV08.10-DEV

[Gravador Web](https://rostermann67.github.io/SENS-Gravador-INT10/) · [Baixar o atualizador compacto](https://github.com/rostermann67/SENS-Gravador-INT10/raw/refs/heads/main/atualizar.html)

Versão experimental para bancada. Use Chrome ou Edge no computador. O gravador online segue as quatro etapas do [SENS Instrumentação](https://github.com/rostermann67/SENS-Instrumentacao) para configurar, instalar, enviar a configuração e ajustar o display. Requer internet para carregar ESP Web Tools. Marque Erase device somente se quiser apagar todos os dados. Na atualização, mantenha o perfil e a polaridade originais.

## Atualizador compacto

O arquivo atualizar.html contém a biblioteca Web Serial e as cinco imagens compiladas. Para uso local, salve atualizar.html e abra no navegador. Se o navegador exigir localhost, sirva a pasta com python -m http.server 8080 --bind 127.0.0.1 e acesse http://127.0.0.1:8080/.

Use apenas em ESP32 clássico de 4 MB já provisionado para SENS com no_ota. Mantenha backup e firmware anterior. A ferramenta valida a tabela de partições, grava a aplicação em 0x10000 e verifica a gravação. Não instala do zero nem altera a configuração do projeto. Não inclua chaves no endereço.

Desconecte as cargas antes do USB. Regras existentes podem voltar a atuar ao reiniciar. A polaridade precisa ser confirmada pelo operador. NORMAL usa GPIO26 ativo alto. R4 e R5 usam GPIO26, 25, 27 e 14 nas versões alto e baixo. Teste com LED e resistor. Validação USB e homologação física pendentes.
