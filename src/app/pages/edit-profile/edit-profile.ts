import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Global } from '../../services/global';

@Component({
  selector: 'app-edit-profile',
  standalone: false,
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css'
})

export class EditProfile implements OnInit {
  profileForm: FormGroup;
  apiUrl = 'https://full.faedg.com/public/api/client/profile/348';

 constructor(private fb: FormBuilder, private http: HttpClient, private toastr: ToastrService , private global : Global) {
    this.profileForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', Validators.required]
    });
  }

  ngOnInit(): void {

    this.loadProfile();
  }

  loadProfile() {
    this.http.get<any>(this.apiUrl).subscribe(data => {
      this.profileForm.patchValue({
        first_name: data.first_name,
        last_name: data.last_name,
        phone: data.phone,
        email: data.email
      });
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      this.http.put(this.apiUrl, this.profileForm.value).subscribe(response => {
       this.toastr.success('update Profile Success')
      this.global.userName = this.profileForm.value.first_name;
      }, error => {
       this.toastr.error('Failed to update Profile')
      });
    }
  }
}