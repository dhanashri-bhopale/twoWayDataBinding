import { Component } from "@angular/core";

@Component({
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.scss']
})

export class ProductComponent{

    searchValue : string = ''

    onSearch(ele: HTMLInputElement): void{
        console.log(ele.value)
        this.searchValue = ele.value
    }

    
Svalue : string = ''

    onAdd(ele: HTMLInputElement): void {
        console.log(ele.value)
        this.Svalue = ele.value
        
    }

    search : string = ''

    onMovie(ele: HTMLInputElement): void{
        console.log(ele.value)
        this.search = ele.value
    }

    searchItem : string = ''
    onItem(ele: HTMLInputElement): void{
        this.searchItem = ele.value
    }

    searchName : string = ''
    onName(ele: HTMLInputElement) :void{
        this.searchName = ele.value
    }

    searchaddress : string = ''
    onAddress(ele: HTMLInputElement): void{
        this.searchaddress = ele.value
    }

}