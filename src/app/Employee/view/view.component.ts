import { Component, inject, OnInit } from '@angular/core';
import { EmpService } from '../../service/emp.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view',
  imports: [CommonModule],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent implements OnInit {
  empService = inject(EmpService);
  router = inject(Router);
  employeeList:any[] = [];
  ngOnInit(): void {
this.empService.getAllEmployees().subscribe(res=>{
  this.employeeList = res as any[];
  console.log(this.employeeList);
})
  }  
  onEdit(emp:any){
    this.empService.empform.patchValue(emp);
this.router.navigateByUrl('/add');
  }
onDelete(id:string){
  if(confirm('Are you sure to delete this record ?')){
    this.empService.deleteEmployee(id).subscribe(res=>{
      this.employeeList = this.employeeList.filter(item=>item.id != id);
      alert('Employee Deleted Successfully');
    })
  }
}

}
