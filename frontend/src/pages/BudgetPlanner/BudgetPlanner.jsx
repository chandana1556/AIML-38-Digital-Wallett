import { useEffect, useState } from "react";
import budgetService from "../../services/budgetService";
import "./BudgetPlanner.css";
import toast from "react-hot-toast";


function Budget() {

    const [budgets, setBudgets] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        category: "",
        budgetAmount: "",
        month: ""
    });



    useEffect(() => {

        fetchBudgets();

    }, []);




    const fetchBudgets = async () => {

        try {

            const data = await budgetService.getBudgets();

            setBudgets(data);


        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Failed to load budgets."
            );


        } finally {

            setLoading(false);

        }

    };





    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };





    const addBudget = async (e) => {

        e.preventDefault();


        try {


            await budgetService.createBudget({

                category: formData.category,

                limitAmount: Number(formData.budgetAmount),

                month: formData.month

            });



            toast.success(
                "Budget created successfully 🎯"
            );



            setFormData({

                category: "",

                budgetAmount: "",

                month: ""

            });



            fetchBudgets();



        } catch (err) {


            const errors = err.response?.data?.errors;


            if (errors) {

                Object.values(errors).forEach((message) => {

                    toast.error(message);

                });

            }
            else {

                toast.error(
                    err.response?.data?.message ||
                    "Failed to create budget"
                );

            }


        }

    };





    if (loading) {

        return (

            <div className="budget-page">

                <div className="budget-container">

                    <h2>
                        Loading budgets...
                    </h2>

                </div>

            </div>

        );

    }





    return (

        <div className="budget-page">


            <div className="budget-container">


                <h1>
                    🎯 Smart Budget Planner
                </h1>


                <p>
                    Track your spending and manage your monthly budget efficiently.
                </p>





                <form
                    className="budget-form"
                    onSubmit={addBudget}
                >



                    <input

                        name="category"

                        placeholder="Category"

                        value={formData.category}

                        onChange={handleChange}

                        required

                    />





                    <input

                        name="budgetAmount"

                        type="number"

                        placeholder="Budget Amount"

                        value={formData.budgetAmount}

                        onChange={handleChange}

                        required

                    />





                    <input

                        name="month"

                        placeholder="Month (Example: 2026-07)"

                        value={formData.month}

                        onChange={handleChange}

                        required

                    />





                    <button type="submit">

                        Add Budget

                    </button>




                </form>






                {
                    error &&

                    <p className="error-text">

                        {error}

                    </p>
                }







                {
                    budgets.length === 0 ? (

                        <p>
                            No budgets found.
                        </p>


                    ) : (



                        <div className="table-wrapper">


                            <table className="budget-table">


                                <thead>

                                    <tr>

                                        <th>
                                            Category
                                        </th>

                                        <th>
                                            Budget
                                        </th>


                                        <th>
                                            Month
                                        </th>

                                    </tr>


                                </thead>




                                <tbody>


                                    {
                                        budgets.map((budget) => (


                                            <tr key={budget.id || budget._id}>


                                                <td>
                                                    {budget.category}
                                                </td>



                                                <td>
                                                    ₹{budget.limitAmount}
                                                </td>

                                                <td>
                                                    {budget.month}
                                                </td>


                                            </tr>


                                        ))
                                    }



                                </tbody>



                            </table>



                        </div>



                    )
                }



            </div>


        </div>

    );

}


export default Budget;