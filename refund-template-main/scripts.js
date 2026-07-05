// Seleciona os elementos do formulário.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//Seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expensesQuantity = document.querySelector("aside header p span")
const expensesTotal = document.querySelector("aside header h2")


// Capturando o evento de input para formatar o valor.
amount.oninput = () => {
  // Obtém o valor atual do input e remove letras, e so permite números.
  let value = amount.value.replace(/\D/g, "")

  // Transformando o valor em centavos.
  value = Number (value) / 100

  //Atualiza o valor do input
  amount.value  = formatCurrencyBRL(value)
  
}

function formatCurrencyBRL(value){
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  return value
}


//Captura o evento de submit do formulário para obter os valores
form.onsubmit = (event) =>{
  event.preventDefault()

  // Cria um objeto com os detalhes da nova despesa.
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }

  // Chama a função que vai adicionar o item na lista.
expenseAdd(newExpense)
}

// Adiciona um novo item na lista.
function expenseAdd(newExpense){
  try {
    // Cria o elemento para adicionar o item (li) na lista (ul).
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")
    
    // Cria o icone da categoria.
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    // Cria o valor da despesa
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small> ${newExpense.amount.toUpperCase().replace("R$", "")}`

    // Cria a info da despesa.  
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")
    // Cria o nome da despesa
    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    // Criando a catégoria da despesa
    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    // Adiciona nome e categoria na div das informações da despesa.
    expenseInfo.append(expenseName, expenseCategory)

    // Cria icone de remover.
    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src", "img/remove.svg")
    removeIcon.setAttribute("alt", "remover")

    // Adiciona as informações no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)


    // Adiciona o item a lista.
    expenseList.append(expenseItem)

    //Limpa o formulário para adicionar um novo item.
    formClear()

    // Atualiza os totais.
    updateTotals()
  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas")
    console.log(error)
  }
}

// Atualizar os totaisl.
function updateTotals(){
  try {
    // Recupera todos os itens (LI) da lisa (UL)
    const items = expenseList.children
    
    //Atualiza a quantidade de itens na lista
    expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`
    
    //Variável para incrementar o total.
    let total = 0

    //Percorre cada item (li) da lista (ul)
    for (let item = 0; item < items.length; item++) {
      const itemAmount = items[item].querySelector(".expense-amount")

      // Remove caracteres não numéricos e substitui a vírgula pelo ponto.
      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".") 

      // Converte o valor para float.
      value = parseFloat(value)

      //Verificar se é um número válido
      if(isNaN (value)) {
        return alert ("Não foi possível atualizar o total. O valor não parece ser um número.")
      }


      // Incrementar o valor total
      total += Number(value)
    }

    // Cria a span para adicionar o R$ formatado
    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$"

    //formata o valor e remove o R$ que será exibido pela small com estilo customizado.
    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

    //Limpa o conteúdo do elemento.
    expensesTotal.innerHTML = ""
    //Adiciona o símbilo da moeda e oo valor total formatado
      expensesTotal.append(symbolBRL, total)

  } catch (error) {
    console.log(error)
    alert("Nao foi possível atualizar os totais")
  }
}

//Evento que captura o clique nos itens da lista
expenseList.addEventListener("click",  function(event){
  //Verificar se o evento selecionado é o icone de remover
  if(event.target.classList.contains("remove-icon")){
    // Obtem a li pai do elemento clicado
    const item = event.target.closest(".expense")
    //remove o item da lista
    item.remove()

    console.log(event)
  }
  // atualiza os totais
  updateTotals()
})

function formClear() {
  //Limpa os campos quando adiciona
  expense.value = ""
  category.value = ""
  amount.value = ""
  //Coloca o foco no expense.
  expense.focus()

}
