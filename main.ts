import { Menu } from "./src/model/Menu"
import { Sim } from "./src/model/Sim"
import  input = require("readline-sync")

export function main(){

    let nome: string
    let profissao: string = ""
    let opcao: number
    
    
    nome = input.question("Diga o nome do seu SIM: ")
    console.clear

    
    const menu: Menu = new Menu()

    const sim: Sim = new Sim(nome.toUpperCase(),profissao)


    menu.MenuProfissao(sim)

    menu.OpcoesJogo(sim)

    sobre()
   
}

function sobre(): void {
    console.log("\n*****************************************************\n")
    console.log("Obrigado por jogar!!\n")
    console.log("Projeto Desenvolvido por: Juan Gustavo")
    console.log("github.com/Juan-Gf/The_Sims_TypeScript")
    console.log("\n*****************************************************")

}

main()