import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Global } from '../../services/global';
import { CountryService } from '../../services/country';


@Component({
  selector: 'app-edit-profile',
  standalone: false,
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css'
})

export class EditProfile implements OnInit {
  profileForm: FormGroup;
  apiUrl = 'https://full.faedg.com/public/api/client/profile/348';
  countries: any[] = [];
  selectedCountry: any;

 constructor(private fb: FormBuilder, private http: HttpClient, private toastr: ToastrService , private global : Global,
  private countryService: CountryService
 ) {
    this.profileForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', Validators.required]
    });
  }

  ngOnInit(): void {
  this.getCountries();
    //this.loadProfile();
    this.countryService.getCountries().subscribe(data => {
      this.countries = data.data;
    });
  }
 getCountries(): void {
  debugger;
    this.countryService.getCountries().subscribe(
      (data) => {
         debugger;
        this.countries = data.data;
        if (this.countries.length > 0) {
          debugger;
          this.selectedCountry = this.countries[0].id;
        }
      },
      (error) => {
        console.error('Error fetching countries:', error);
        this.toastr.error('Failed to load countries.', 'Error');
      }
    );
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

