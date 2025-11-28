import { colors } from "../util/colors"

export class Sim {

    private _nome: string
    private _profissao: string

    private _fome: number = 100
    private _energia: number = 100
    private _lazer: number = 100
    private _higiene: number = 100
    private _dinheiro: number = 50
    private _vivo: boolean
    private _diasSobrevivido: number
    private _motivoMorte: string 


    constructor(nome: string, profissao: string) {

        this._nome = nome.toWellFormed()
        this._profissao = profissao.toLocaleUpperCase()  
        this._fome      
        this._energia
        this._lazer
        this._higiene
        this._dinheiro
        this._vivo = true
        this._diasSobrevivido = 1
        this._motivoMorte = "" 

    }

    public mostraStatus(): void {
        
        console.log("\n****** Status %s ******", this._nome)
        console.log("** Profissão - %s **",this._profissao)
        
        console.log("\n🍴 Fome: " + this._fome)
        console.log("🔋 Energia: " + this._energia)
        console.log("😃 Lazer: " + this._lazer)
        console.log("🛀 Higiene: " + this._higiene)
        console.log("💵 Dinheiro: " + this._dinheiro)

    }

    public get nome() {
        return this._nome
    }

    public set nome(nome: string) {
        this._nome = nome
    }

    public get profissao() {
        return this._profissao

    }

    public set profissao(profissao: string) {
        this._profissao = profissao
    }

    public get fome() {
        return this._fome

    }

    public set fome(fome: number) {
        this._fome = fome
    }

    public get energia() {
        return this._energia
    }

    public set energia(energia: number) {
        this._energia = energia
    }

    public get lazer() {
        return this._lazer
    }

    public set lazer(lazer: number) {
        this._lazer = lazer
    }

    public get higiene() {
        return this._higiene
    }

    public set higiene(higiene: number) {
        this._higiene = higiene
    }

    public get dinheiro() {
        return this._dinheiro
    }

    public set dinheiro(dinheiro: number) {
        this._dinheiro = dinheiro
    }

    public get vivo() {
        return this._vivo
    }

    public set vivo(vivo: boolean) {
        this._vivo = vivo
    }

    public get diasSobrevivido() {
        return this._diasSobrevivido
    }

    public set diasSobrevivido(diasSobrevivido: number) {
        this._diasSobrevivido = diasSobrevivido 
    }

     public get motivoMorte() {
        return this._motivoMorte
    }

    public set motivoMorte(morte: string) {
        this._motivoMorte = morte
    }

    public comer(sim: Sim): void {
        console.log("\n%s está comendo ...\n",sim.nome)
        sim.fome = Math.min(100,sim.fome + 40)
        console.log(colors.fg.greenstrong,"🍴 +40",colors.reset)
        console.log(colors.fg.redstrong,"🔋 -10",colors.reset)
        console.log(colors.fg.redstrong,"🛀 -15",colors.reset)
        sim.energia -= 10
        sim.higiene -= 15
    }

    public dormir(sim: Sim): void {
        console.log("\n%s está dormindo ...\n",sim.nome)
        sim.energia = Math.min(100,sim.energia + 40)
        console.log(colors.fg.greenstrong,"🔋 +40",colors.reset)
        console.log(colors.fg.redstrong,"🍴 -15",colors.reset)
        console.log(colors.fg.redstrong,"🛀 -20",colors.reset)
        sim.fome -= 15
        sim.higiene -= 20
    }

    public assistirTv (sim: Sim): void {
        console.log("\n%s está assistindo TV ...\n", sim.nome)
        sim.lazer = Math.min(100, sim.lazer + 40)
        console.log(colors.fg.greenstrong,"😃 +40",colors.reset)
        console.log(colors.fg.redstrong,"🍴 -15",colors.reset)
        console.log(colors.fg.redstrong,"🔋 -5",colors.reset)
        sim.fome -= 15
        sim.energia -= 5
    }

    public trabalhar (sim: Sim): void {
        console.log("\n%s está trabalhando - %s ...\n", sim.nome, sim.profissao)
        sim.dinheiro += 50
        console.log(colors.fg.greenstrong,"💵 +50",colors.reset)
        console.log(colors.fg.redstrong,"🍴 -25",colors.reset)
        console.log(colors.fg.redstrong,"🔋 -40",colors.reset)
        console.log(colors.fg.redstrong,"😃 -10",colors.reset)
        console.log(colors.fg.redstrong,"🛀 -20",colors.reset)
        sim.fome -= 25
        sim.energia -= 40
        sim.lazer -= 10
        sim.higiene -= 20
       
    }

    public tomarBanho(sim: Sim): void{
        console.log("\n%s está tomando banho ...\n", sim.nome)
        sim.higiene = Math.min(100, sim.higiene + 40)
        console.log(colors.fg.greenstrong,"🛀 +40",colors.reset)
        console.log(colors.fg.redstrong,"🔋 -10",colors.reset)
        console.log(colors.fg.redstrong,"😃 -10",colors.reset)
        sim.energia -= 10
        sim.lazer -= 10
        
    }

    public passarTempo(sim: Sim){

        console.log("\n***********************************\n")
        console.log("*** Passando o tempo ***\n")
        console.log(colors.fg.redstrong,"🍴 -20",colors.reset)
        console.log(colors.fg.redstrong,"🔋 -20",colors.reset)
        console.log(colors.fg.redstrong,"😃 -20",colors.reset)
        console.log(colors.fg.redstrong,"🛀 -20",colors.reset)
        console.log("\n***********************************\n")

        sim.fome -= 20
        sim.energia -= 20
        sim.higiene -= 20
        sim.lazer -= 20
        sim.diasSobrevivido += 1
    }

    public testaVivo(sim: Sim): boolean{
        if(sim.fome <= 0){
            sim.motivoMorte = "Morreu de Fome ... 💀"
            sim.fome = 0
            sim.vivo = false
            return false
        }
        else if(sim.energia <= 0 ){
            sim.motivoMorte = "Morreu de Cansaço ... 💀"
            sim.energia = 0
            sim.vivo = false
            return false
        }
        else if(sim.higiene <= 0){
            sim.motivoMorte = "Morreu por falta de banho ... 💀"
            sim.higiene = 0
            sim.vivo = false
            return false
        }
        else if(sim.lazer <= 0){
            sim.motivoMorte = "Morreu por falta de diversão ... 💀"
            sim.lazer = 0
            sim.vivo = false
            return false
        }

        return true

    }

}