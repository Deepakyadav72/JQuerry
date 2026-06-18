$(document).ready(function(){

    loadUsers();

    $("#saveBtn").click(function(){

        let name = $("#name").val();
        let email = $("#email").val();

        if(name === "" || email === ""){
            alert("All fields are required");
            return;
        }

        $.ajax({

            url:"http://localhost:3000/users",
            type:"POST",

            contentType:"application/json",

            data:JSON.stringify({
                name:name,
                email:email
            }),

            success:function(){

                alert("User Added");

                $("#name").val("");
                $("#email").val("");

                loadUsers();
            }

        });

    });

});


function loadUsers(){

    $.ajax({

        url:"http://localhost:3000/users",
        type:"GET",

        success:function(users){

            let output="";

            $.each(users,function(index,user){

                output += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>

                    <td>
                        <button onclick="deleteUser(${user.id})">
                            Delete
                        </button>
                    </td>

                </tr>
                `;
            });

            $("#userData").html(output);
        }

    });

}


function deleteUser(id){

    $.ajax({

        url:`http://localhost:3000/users/${id}`,
        type:"DELETE",

        success:function(){

            alert("User Deleted");

            loadUsers();
        }

    });

}