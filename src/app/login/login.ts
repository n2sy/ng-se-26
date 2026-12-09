import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
    selector: 'app-login',
    imports: [FormsModule, JsonPipe],
    templateUrl: './login.html',
    styleUrl: './login.css',
})
export class Login {
    defaultSkill: string = "python";
    myComment: string = "Cours Angular à Sesame"
    submitHandler(f) {
        console.log(f)
    }

    generatePwd(f: NgForm) {
        f.setValue({
            "login": "",
            "password": crypto.randomUUID(),
            "infos": {
                "skill": "",
                "comment": ""

            }
        })
    }
    generatePwdII(f: NgForm) {
        f.form.patchValue({
            "password": crypto.randomUUID(),

        })
    }

    reinitialiser(f: NgForm) {
        f.reset();
    }
    reinitialiserV2(f: NgForm) {
        f.setValue({
            "login": "",
            "password": "",
            "infos": {
                "skill": this.defaultSkill,
                "comment": "Cours Angular à Sesame"

            }
        })
    }
}
