from forms import RegistrationForm
from flask import Flask, render_template, request, jsonify
from flask_sqlalchemy import SQLAlchemy
app = Flask(__name__)
app.config['SECRET_KEY']='key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
db = SQLAlchemy(app)
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), index=True, unique=True)
    password = db.Column(db.String(128))

    def __repr__(self):
        return f'User {self.username}'

class ShippingInfo(db.Model):
    ship_id = db.Column(
        db.Integer,
        primary_key=True)
    full_name = db.Column(db.String(50))
    address = db.Column(db.String(50))
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"))

    def __repr__(self):
        return f"{self.full_name}'s address is {self.address}."

with app.app_context():
    db.create_all()
    ShippingInfo.query.delete()

    ship1 = ShippingInfo(full_name="Claudia Reyes",
                     address="Amsterdam 210, CDMX, Mexico", user_id=2)

    ship2 = ShippingInfo(full_name="Roy Latte", address="Beau St, Bath BA1 1QY, UK", user_id=1)

    ship3 = ShippingInfo(full_name="Ruby Fuzz",
                         address="99 Corduroy Lane, San Jose, CA", user_id=3)

    ship4 = ShippingInfo(full_name="Mary Susie",
                         address="23 Keyhole Lane, San Francisco, CA", user_id=4)

    db.session.add(ship1)
    db.session.add(ship2)
    db.session.add(ship3)
    db.session.add(ship4)
    db.session.commit()

@app.route("/about", methods=["GET"])
def about():
    return render_template("about.html")

@app.route("/")
def welcome(): 
    return render_template("home.html", name="Parker")

@app.route("/shop", methods=["GET"])
def shop():
    cart = ["12oz Medium Roast", "24oz French Roast", "96oz Whole Beans"]  
    return render_template("shop.html", cart=cart)

@app.route("/admin", methods=["GET"])
def admin():
    db_users = User.query.all()
    db_shippers = ShippingInfo.query.all()

    users = []
    for db_user in db_users:
        users.append({
            "username": db_user.username,
            "id": db_user.id
        })

    shippers = []
    for db_shipper in db_shippers:
        shippers.append({
            "full_name": db_shipper.full_name,
            "address": db_shipper.address,
            "user_id": db_shipper.user_id
        })

    return jsonify({
        "users": users,
        "shippers": shippers
    })

@app.route('/register', methods=['POST'])
def register():
    json_data = request.get_json()
    user_match = User.query.filter_by(username=json_data['uname']).first()
    if user_match:
        return jsonify({'Message': 'User already exists!'})

    new_user = User(username = json_data['uname'], password = json_data['pword'])
    db.session.add(new_user)
    db.session.commit()

    return jsonify({'Message': 'A new user was created!'}) 

