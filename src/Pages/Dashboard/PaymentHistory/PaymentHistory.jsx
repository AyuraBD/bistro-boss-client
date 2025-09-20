import { useContext } from "react"
import { AuthContext } from "../../../Providers/AuthProviders"
import { useQuery } from "@tanstack/react-query";
import UseAxiosSecure from "../../../Hooks/UseAxiosSecure";
import SectionTitle from "../../../Components/Sections/SectionTitle";

const PaymentHistory = () => {
  const {user} = useContext(AuthContext);
  const axiosSecure = UseAxiosSecure();
  const {data: payments = []} = useQuery({
    queryKey: ['payments', user?.email],
    queryFn: async () =>{
      const res = await axiosSecure.get(`/payments/${user?.email}`);
      return res.data;
    }
  })
  return (
    <div className="px-6 lg:px-10">
      <SectionTitle heading="Payment History"></SectionTitle>
      <div>
        <h3 className="text-2xl font-bold mb-4">Total payments: {payments.length}</h3>
        <div>
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              {/* head */}
              <thead className="bg-primary-color text-white rounded-lg">
                <tr>
                  <th>SL</th>
                  <th>Price</th>
                  <th>Transaction ID</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {/* row 1 */}
                {payments && payments.map((payment, idx) => <tr key={payment._id}>
                  <th>{idx + 1}</th>
                  <td>${payment.price}</td>
                  <td>{payment.transactionId}</td>
                  <td>{payment.status}</td>
                </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentHistory