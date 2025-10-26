import validator from 'validator';

export default class Contato{
  constructor(formClass){
    this.form = document.querySelector(formClass);
  }

  init(){
    this.events();
  }

  events(){
    if(!this.form) return;
    this.form.addEventListener('submit', e => {
      e.preventDefault();
      this.validate(e);
    });
  }

  validate(e){
    const el = e.target;
    const nomeInput = el.querySelector('input[name="nome"]');
    const sobrenomeInput = el.querySelector('input[name="sobrenome"]');
    const emailInput = el.querySelector('input[name="email"]');
    const telefonelInput = el.querySelector('input[name="telefone"]');
    let error = false;

    if(nomeInput.value.length <= 2){
      alert('Nome inválido');
      error = true;
    }

    if(sobrenomeInput.value.length <= 2){
      alert('Sobrenome inválido');
      error = true;
    }

    if(!validator.isEmail(emailInput.value)){
      alert('Email inválido')
      error = true;
    }

    if(telefonelInput.value.length < 11 || telefonelInput.value.length > 11){
      alert('Telefone inválido');
      error = true;
    }

    if(!error) el.submit();
  }
}
