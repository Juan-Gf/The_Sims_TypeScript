import input = require("readline-sync")
import { Sim } from "./Sim"
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net"
import { colors } from "../util/colors"

export class Menu {

    public MenuProfissao (sim: Sim): void {
        let opcao: number
        let prof: string 
        console.clear()
        console.log("\nEscolha a Profissão de "+sim.nome)
        console.log("\n***********************************")
        console.log("   1 -  📸  Fotografo ")
        console.log("   2 - 👨‍⚕️  Médico ")
        console.log("   3 - 👨‍💼 Advogado ")
        console.log("   4 - 👨‍🌾 Jardineiro ")
        console.log("\n***********************************")
        
        opcao = input.questionInt("\nEscolha a profissao: ")
        
        switch(opcao){

            case 1:
                sim.profissao = "FOTÓGRAFO"
                break
            case 2:
                sim.profissao = "MÉDICO"
                break
            case 3:
                sim.profissao = "ADVOGADO"
                break
            case 4:
                sim.profissao = "JARDINEIRO"
                break
            default:
                console.log("\nOpção Invalida")
                console.log("Profissão Escolhida pelo Sistema")
                sim.profissao = "LOGISTA"
                break
        }
        this.LimpaTela()
        
    }

    public OpcoesJogo(sim: Sim): void {
        let opcao: number
        let teste: boolean = true 
        let acao: number = 0

        do{ 

            console.log("     **  Comandos de Jogo  **  ")
            console.log("\n***********************************")
            console.log("   1 - Ver Status do Sim ")
            console.log("   2 - Comer")
            console.log("   3 - Tomar banho ")
            console.log("   4 - Assistir TV")
            console.log("   5 - Dormir")
            console.log("   6 - Trabalhar")
            console.log("   7 - Acessar Loja")
            console.log("   8 - Passar Tempo")
            console.log("   0 - Sair do Jogo")
            console.log("***********************************\n")
        
            opcao = input.questionInt("Escolha o comando desejado: ")
            
            switch(opcao){

                case 1:
                    console.clear()
                    sim.mostraStatus();
                    this.LimpaTela()
                    break

                case 2:
                    console.clear()
                    sim.comer(sim)
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 3:
                    console.clear()
                    sim.tomarBanho(sim)
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 4:
                    console.clear()
                    sim.assistirTv(sim)
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break
                
                case 5:
                    console.clear()
                    sim.dormir(sim)                    
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 6:
                    console.clear()
                    sim.trabalhar(sim)
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break
                
                case 7:
                    console.clear()
                    this.MenuLoja(sim)
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 8:
                    console.clear()
                    sim.passarTempo(sim)
                    acao = 0
                    this.LimpaTela()
                    break

                case 0:
                    console.clear()
                    sim.mostraStatus()
                    console.log("\n***********************************\n")
                    console.log("Seu SIM - %s, sobreviveu %i dias", sim.nome, sim.diasSobrevivido)
                    console.log("\n***********************************")
                    teste = false
                    break
                
                default:
                    console.log("Comando Invalido")
                    console.log("Verifique os comandos no Menu")
                    this.LimpaTela()
                    break
            }

            if(sim.testaVivo(sim) == false){
                teste = sim.testaVivo(sim)
            }

        }

        while(teste)

            if(sim.vivo == false){
                console.clear()
                sim.mostraStatus()

                console.log("\n***********************************\n")
                console.log(" Seu SIM - %s, sobreviveu %i dias", sim.nome, sim.diasSobrevivido)
                console.log(colors.fg.redstrong,"Causa da morte : ", sim.motivoMorte,colors.reset,)

            }
    }

    public MenuLoja(sim: Sim): void {
        let opcao: number
        let teste: boolean = true 

        do{

            console.log(" Itens da Loja")
            console.log("\n***********************************")
            console.log("   1 - 💵  60.00 - 😃 Video Game 😃")
            console.log("   2 - 💵 100.00 - 🍴 Restarante Chique 🍴")
            console.log("   3 - 💵  50.00 - 🛀 Hidromassagem  🛀")
            console.log("   4 - 💵  75.00 - 🍴😃 Ir ao Cinema  🍴😃")
            console.log("   5 - 💵 300.00 - 🍴🔋😃🛀 Viagem 🍴🔋😃🛀")
            console.log("   0 - Sair da Loja")
            console.log("***********************************\n")

            console.log("Saldo em conta: 💵 %f\n", sim.dinheiro)
        
            opcao = input.questionInt("Digite o item desejado: ")

            switch(opcao){
                case 1:
                    if(sim.dinheiro >= 60.00){
                    console.log("%s está jogando Video Game \n", sim.nome)
                    console.log(colors.fg.greenstrong,"😃 +70",colors.reset)
                    console.log(colors.fg.redstrong,"💵 -60.00",colors.reset)
                    sim.lazer = Math.min(100,sim.lazer+70)
                    sim.dinheiro -= 60.00
                    }
                    else{
                        console.log(colors.fg.redstrong,"\nSaldo insufuciente..",colors.reset)
                    }
                    this.LimpaTela()
                    break

                case 2:
                    if(sim.dinheiro >= 100.00){
                    console.log("%s está no Restaurante Chique \n", sim.nome)
                    console.log(colors.fg.greenstrong,"🍴 +70",colors.reset)
                    console.log(colors.fg.redstrong,"💵 -100.00",colors.reset)
                    sim.fome = Math.min(100,sim.fome+70)
                    sim.dinheiro -= 100.00
                    }
                    else{
                        console.log(colors.fg.redstrong,"\nSaldo insufuciente..",colors.reset)
                    }
                    
                    this.LimpaTela()
                    break

                case 3:
                    if(sim.dinheiro >= 50.00){
                    console.log("%s está na Hidromassagem \n", sim.nome)
                    console.log(colors.fg.greenstrong,"🛀 +70",colors.reset)
                    console.log(colors.fg.redstrong,"💵 -50.00",colors.reset)
                    sim.higiene = Math.min(100,sim.higiene+70)
                    sim.dinheiro -= 50.00
                    }
                    else{
                        console.log(colors.fg.redstrong,"\nSaldo insufuciente..",colors.reset)
                    }
                    
                    this.LimpaTela()
                    break

                case 4:
                    if(sim.dinheiro >= 75.00){
                    console.log("%s está indo ao Cinema \n", sim.nome)
                    console.log(colors.fg.greenstrong,"🍴 +50",colors.reset)
                    console.log(colors.fg.greenstrong,"😃 +50",colors.reset)
                    console.log(colors.fg.redstrong,"💵 -75.00",colors.reset)
                    sim.fome = Math.min(100,sim.fome+50)
                    sim.lazer = Math.min(100,sim.lazer+50)
                    sim.dinheiro -= 75.00
                    }
                    else{
                        console.log(colors.fg.redstrong,"\nSaldo insufuciente..",colors.reset)
                    }
                    this.LimpaTela()
                    break
                
                case 5:
                     if(sim.dinheiro >= 80.00){
                    console.log("%s está em uma Viagem \n", sim.nome)
                    console.log(colors.fg.greenstrong,"🍴 +50",colors.reset)
                    console.log(colors.fg.greenstrong,"🔋 +50",colors.reset)
                    console.log(colors.fg.greenstrong,"😃 +50",colors.reset)
                    console.log(colors.fg.greenstrong,"🛀 +50",colors.reset)
                    console.log(colors.fg.redstrong,"💵 -300.00",colors.reset)
                    sim.fome = Math.min(100,sim.fome+50)
                    sim.energia = Math.min(100,sim.energia+50)
                    sim.lazer = Math.min(100,sim.lazer+50)
                    sim.higiene = Math.min(100,sim.higiene+50)
                    sim.dinheiro -= 300.00
                    }
                    else{
                        console.log(colors.fg.redstrong,"\nSaldo insufuciente..",colors.reset)
                    }
                    this.LimpaTela()
                    break

                case 0:
                    teste = false
                    console.log("\nSaindo da Loja")
                    break
                
                default:
                    console.log("\nComando Invalido")
                    console.log("Verifique o Codigo dos itens da Loja")
                    this.LimpaTela()
                    break
            }   
    
        }
        while(teste)

} 

    public LimpaTela(){
        input.question("\nPressione ENTER para continuar ")
        console.clear()
    }

    public contadorAcao(acao: number, sim: Sim): number {
        if(acao > 2){
            this.LimpaTela()
            console.log("\n***********************************\n")
            console.log("Você realizou as 3 ações diaria, o tempo irá passar.")
            sim.passarTempo(sim)
            return 0
        }else
            acao += 1
            return acao
    }
}

