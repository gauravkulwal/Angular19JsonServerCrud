import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class EmpService {
fb = inject(FormBuilder);
readonly dbUrl ='http://localhost:3000/employee';
  constructor(private http: HttpClient) { }

  empform = this.fb.group({
    id: [''],
    fullName: ['',Validators.required],
    gender:['Male'],
    contact: ['',[Validators.required,Validators.minLength(10),Validators.maxLength(10)]], 
   
    department: [''],
    permanent:[false]
  })

  empFormClear(){
    this.empform.reset();
    this.empform.controls['contact'].setValue('');
    this.empform.controls['gender'] .setValue('Male');
    this.empform.controls['permanent'] .setValue(false) ;
    this.empform.controls['id'] .setValue('') ;
    this.empform.controls['fullName'] .setValue('') ;
    
    this.empform.controls['department'] .setValue('') ;
  }
  getAllEmployees(){
    return this.http.get(this.dbUrl);
    } 
  addEmployee(emp:any){
    return this.http.post(this.dbUrl,emp);
  }
  getEmployeeById(id:string){
    return this.http.get(this.dbUrl + '/' + id);
  }
  updateEmployee(emp:any){
    return this.http.put(this.dbUrl + '/' + emp.id,emp);
  }
  deleteEmployee(id:string){
    return this.http.delete(this.dbUrl + '/' + id);
  }
}
