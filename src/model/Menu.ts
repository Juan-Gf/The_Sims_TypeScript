import input = require("readline-sync")
import { Sim } from "./Sim"
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net"

export class Menu {

    public MenuProfissao (sim: Sim): void {
        let opcao: number
        let prof: string 

        console.log("Escolha a Profissão de "+sim.nome)
        console.log("\n***********************************")
        console.log("   1 - Fotografo ")
        console.log("   2 - Médico ")
        console.log("   3 - Advogado ")
        console.log("   4 - Jardineiro ")
        console.log("***********************************")
        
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
                console.log("Opção Invalida")
                console.log("Profissão Escolhida pelo Sistema")
                sim.profissao = "LOGISTA"
                break
        }
        console.clear()
        
    }

    public OpcoesJogo(sim: Sim): void {
        let opcao: number
        let teste: boolean = true 
        let acao: number = 0

        do{ 

            console.log("Comandos de Jogo")
            console.log("\n***********************************")
            console.log("   1 - Ver Status do Sim ")
            console.log("   2 - Comer")
            console.log("   3 - Tomar banho ")
            console.log("   4 - Assistir TV")
            console.log("   5 - Dormir")
            console.log("   6 - Trabalhar")
            console.log("   7 - Acesso a Loja")
            console.log("   8 - Passar Tempo")
            console.log("   0 - Sair do Jogo")
            console.log("***********************************\n")
        
            opcao = input.questionInt("Digite o comando desejado: ")
            
            switch(opcao){

                case 1:
                    sim.mostraStatus();
                    this.LimpaTela()
                    break

                case 2:
                    sim.comer(sim)
                    
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 3:
                    sim.tomarBanho(sim)

                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 4:
                    sim.assistirTv(sim)
                    
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break
                
                case 5:
                    sim.dormir(sim)
                    
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 6:
                    sim.trabalhar(sim)
                    
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break
                
                case 7:
                    this.MenuLoja(sim)
                    
                    acao = this.contadorAcao(acao, sim)
                    this.LimpaTela()
                    break

                case 8:
                    sim.passarTempo(sim)
                    acao = 0
                    this.LimpaTela()
                    break

                case 0:
                    sim.mostraStatus()
                    console.log("\n***********************************\n")
                    console.log("\nObrigado por Jogar!")
                    console.log("Seu SIM - %s, sobreviveu %i dias", sim.nome, sim.diasSobrevivido)
                    console.log("\n***********************************\n")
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
                sim.mostraStatus()

                console.log("\n***********************************\n")
                console.log("Obrigado por Jogar!")
                console.log("Seu SIM - %s, sobreviveu %i dias", sim.nome, sim.diasSobrevivido)
                console.log("\n***********************************\n")
                console.log("Causa da morte : %s", sim.motivoMorte)

            }
    }

    public MenuLoja(sim: Sim): void {
        let opcao: number
        let teste: boolean = true 

        do{

            console.log("Itens da Loja")
            console.log("\n***********************************")
            console.log("   1 - R$  60.00 - Video Game        - +Lazer+ ")
            console.log("   2 - R$ 100.00 - Restarante Chique - +Fome+")
            console.log("   3 - R$  50.00 - Hidromassagem     - +Higiene+")
            console.log("   4 - R$  75.00 - Ir ao Cinema      - +Lazer+Fome+")
            console.log("   5 - R$  80.00 - Banho Premium     - +Higiene+")
            console.log("   0 - Sair da Loja")
            console.log("***********************************\n")

            console.log("Valor em conta: R$ %f\n", sim.dinheiro)
        
            opcao = input.questionInt("Digite o item desejado: ")

            switch(opcao){
                case 1:
                    if(sim.dinheiro >= 60.00){
                    console.log("%s está jogando Video Game mais pontos de lazer", sim.nome)
                    sim.dinheiro -= 60.00
                    sim.lazer += 70
                    }
                    else{
                        console.log("Valor em conta insufuciente..")
                    }
                    this.LimpaTela()
                    break

                case 2:
                    if(sim.dinheiro >= 100.00){
                    console.log("%s está no Restaurante Chique mais pontos de fome", sim.nome)
                    sim.dinheiro -= 100.00
                    sim.fome += 70
                    }
                    else{
                        console.log("Valor em conta insufuciente..")
                    }
                    
                    this.LimpaTela()
                    break

                case 3:
                    if(sim.dinheiro >= 50.00){
                    console.log("%s está na Hidromassagem mais pontos de higiene", sim.nome)
                    sim.dinheiro -= 50.00
                    sim.higiene += 70
                    }
                    else{
                        console.log("Valor em conta insufuciente..")
                    }
                    
                    this.LimpaTela()
                    break

                case 4:
                    if(sim.dinheiro >= 75.00){
                    console.log("%s está indo ao Cinema mais pontos de lazer e fome", sim.nome)
                    sim.dinheiro -= 75.00
                    sim.fome += 50
                    sim.lazer += 50
                    }
                    else{
                        console.log("Valor em conta insufuciente..")
                    }
                    this.LimpaTela()
                    break
                
                case 5:
                     if(sim.dinheiro >= 80.00){
                    console.log("%s está no Banho Premium mais pontos de higiene", sim.nome)
                    sim.dinheiro -= 80.00
                    sim.higiene += 80
                    }
                    else{
                        console.log("Valor em conta insufuciente..")
                    }
                    this.LimpaTela()
                    break

                case 0:
                    teste = false
                    console.log("Saindo da Loja")
                    this.LimpaTela()
                    break
                
                default:
                    console.log("Comando Invalido")
                    console.log("Verifique os itens no Menu")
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
            console.log("\n***********************************\n")
            console.log("Você realizou as 3 ações diaria, o tempo ira passar.")
            sim.passarTempo(sim)
            return 0
        }else
            acao += 1
            return acao
    }
}

