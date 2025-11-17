var KEY = 'mini_finance_v1';

var form = document.getElementById('form');
var desc = document.getElementById('desc');
var amount = document.getElementById('amount');
var typeEl = document.getElementById('type');
var listEl = document.getElementById('list');
var balanceEl = document.getElementById('balance');
var incomeEl = document.getElementById('income');
var expenseEl = document.getElementById('expense');
var clearBtn = document.getElementById('clear');

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {
    return [];
  }
}
function save(a) {
  localStorage.setItem(KEY, JSON.stringify(a));
}
function fmt(v) {
  return '₹' + Number(v).toFixed(2);
}

var txs = load();

function render() {
  listEl.innerHTML = '';
  var inc = 0, exp = 0;
  for (var i = 0; i < txs.length; i++) {
    var t = txs[i];
    var li = document.createElement('li');
    var left = document.createElement('div');
    left.textContent = t.desc || '(no desc)';
    var right = document.createElement('div');
    right.textContent = (t.type === 'income' ? '+ ' : '- ') + fmt(t.amount);
    var btn = document.createElement('button');
    btn.textContent = 'X';
    btn.className = 'del';
    (function(index){ btn.onclick = function(){ txs.splice(index,1); save(txs); render(); }; })(i);
    right.appendChild(btn);
    li.appendChild(left);
    li.appendChild(right);
    listEl.appendChild(li);
    if (t.type === 'income') inc += Number(t.amount); else exp += Number(t.amount);
  }
  incomeEl.textContent = fmt(inc);
  expenseEl.textContent = fmt(exp);
  balanceEl.textContent = fmt(inc - exp);
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  var d = desc.value.trim();
  var a = parseFloat(amount.value);
  var ty = typeEl.value;
  if (!d || !a) { alert('Enter description and amount'); return; }
  txs.unshift({ desc: d, amount: a, type: ty });
  save(txs);
  desc.value = '';
  amount.value = '';
  render();
});

clearBtn.addEventListener('click', function(){
  if (!confirm('Clear all?')) return;
  txs = [];
  save(txs);
  render();
});

render();
