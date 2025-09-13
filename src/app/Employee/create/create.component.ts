import { Component, inject, Inject, OnInit } from '@angular/core';
import { EmpService } from '../../service/emp.service';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-create',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent implements OnInit {
  empService = inject(EmpService);
  router = inject(Router);
  constructor() { }
  employeeList: any[] = [];
  ngOnInit(): void {
    this.empService.getAllEmployees().subscribe(res => {
      this.employeeList = res as any[];
      console.log(this.employeeList);
    })
  }
  departments = ['IT', 'HR', 'Payroll', 'Admin', 'Finance'];

  get f() {
    return this.empService.empform.controls;
  }
  employeeFormSubmit() {
    if (this.empService.empform.valid) {
      if (this.empService.empform.value.id == '') {
        const id = this.employeeList.length + 1;
        this.empService.empform.value.id = id.toString();
        console.log(this.empService.empform.value.id);
        this.empService.addEmployee(this.empService.empform.value).subscribe(res => {
          this.employeeList.push(res);
        })
        this.empService.empFormClear();
        alert('Employee Added Successfully');
      }
      else {
        this.empService.updateEmployee(this.empService.empform.value).subscribe(res => {
          this.empService.empFormClear();
          alert('Employee Updated Successfully');
        })
      }

    }
    this.router.navigateByUrl('/list');
  }
}


